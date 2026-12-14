require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = +process.env.PORT || 3000;

const origins = (process.env.CORS_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
app.use(cors(origins.length ? { origin: origins } : {}));
app.use(express.json({ limit: '30mb' }));           // gambar soal base64 & riwayat tryout bisa besar

/* ---------- util ---------- */
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const bad = (res, msg) => res.status(400).json({ error: msg });
const str = (v, max) => (typeof v === 'string' && v.length && v.length <= max) ? v : null;
const parse = (s, fb) => { try { return JSON.parse(s); } catch { return fb; } };
const APP_KEYS = new Set(['timer', 'ui', 'to']);

/* ---------- health ---------- */
app.get('/api/health', wrap(async (req, res) => {
  await db.query('SELECT 1');
  res.json({ ok: true });
}));

/* ---------- semua data sekaligus (dipanggil saat aplikasi dibuka) ---------- */
app.get('/api/state', wrap(async (req, res) => {
  const [[prog], [notes], [qs], [tos], [ses], [apps]] = await Promise.all([
    db.query('SELECT materi_id FROM progress_materi'),
    db.query('SELECT materi_id, content FROM notes'),
    db.query('SELECT * FROM custom_questions ORDER BY created_at, id'),
    db.query('SELECT * FROM tryout_history ORDER BY taken_at'),
    db.query('SELECT id, tanggal, detik, materi, ts FROM study_sessions ORDER BY ts'),
    db.query('SELECT k, v FROM app_state'),
  ]);

  res.json({
    progress: Object.fromEntries(prog.map(r => [r.materi_id, true])),
    notes: Object.fromEntries(notes.map(r => [r.materi_id, r.content])),
    questions: qs.map(rowToQuestion),
    tryouts: tos.map(r => {
      const d = parse(r.detail, {});
      return { id: r.id, date: Number(r.taken_at), n: r.n_soal, correct: r.benar, wrong: r.salah,
               empty: r.kosong, score: Number(r.skor), dur: r.durasi_menit, qs: d.qs || [], ans: d.ans || [] };
    }),
    sessions: ses.map(r => ({ id: r.id, date: r.tanggal, sec: r.detik, materi: r.materi, ts: Number(r.ts) })),
    appState: Object.fromEntries(apps.map(r => [r.k, parse(r.v, null)])),
  });
}));

/* ---------- progress materi ---------- */
app.put('/api/progress', wrap(async (req, res) => {
  const id = str(req.body.id, 255);
  if (!id) return bad(res, 'id materi tidak valid');
  if (req.body.done) await db.query('INSERT IGNORE INTO progress_materi (materi_id) VALUES (?)', [id]);
  else await db.query('DELETE FROM progress_materi WHERE materi_id = ?', [id]);
  res.json({ ok: true });
}));

/* ---------- catatan ---------- */
app.put('/api/notes', wrap(async (req, res) => {
  const id = str(req.body.id, 255);
  const content = typeof req.body.content === 'string' ? req.body.content : null;
  if (!id || content === null) return bad(res, 'data catatan tidak valid');
  if (content === '') await db.query('DELETE FROM notes WHERE materi_id = ?', [id]);
  else await db.query(
    'INSERT INTO notes (materi_id, content) VALUES (?, ?) ON DUPLICATE KEY UPDATE content = VALUES(content)',
    [id, content]);
  res.json({ ok: true });
}));

/* ---------- bank soal ---------- */
function rowToQuestion(r) {
  const isian = r.tipe === 'isian';
  const q = { id: r.id, m: r.mapel, k: r.kelas, b: r.bab, t: r.tipe, q: r.soal, e: r.pembahasan || '', img: r.gambar || null };
  if (isian) { q.ans = r.jawaban_isian || ''; q.o = []; q.a = -1; }
  else { q.o = parse(r.opsi, []); q.a = r.jawaban_idx; }
  return q;
}

app.put('/api/questions', wrap(async (req, res) => {
  const x = req.body || {};
  const id = str(x.id, 40), m = str(x.m, 80), b = str(x.b, 255), q = str(x.q, 20000);
  const k = +x.k, t = x.t === 'isian' ? 'isian' : 'pg';
  if (!id || !m || !b || !q || ![11, 12].includes(k)) return bad(res, 'data soal tidak lengkap');

  let opsi = null, idx = -1, ans = null;
  if (t === 'isian') {
    ans = str(x.ans, 500);
    if (!ans) return bad(res, 'jawaban isian wajib diisi');
  } else {
    if (!Array.isArray(x.o) || x.o.length < 2 || x.o.some(v => typeof v !== 'string' || !v)) return bad(res, 'pilihan jawaban tidak valid');
    idx = +x.a;
    if (!Number.isInteger(idx) || idx < 0 || idx >= x.o.length) return bad(res, 'kunci jawaban tidak valid');
    opsi = JSON.stringify(x.o);
  }
  await db.query(
    `INSERT INTO custom_questions (id, mapel, kelas, bab, tipe, soal, opsi, jawaban_idx, jawaban_isian, pembahasan, gambar)
     VALUES (?,?,?,?,?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE mapel=VALUES(mapel), kelas=VALUES(kelas), bab=VALUES(bab), tipe=VALUES(tipe), soal=VALUES(soal),
       opsi=VALUES(opsi), jawaban_idx=VALUES(jawaban_idx), jawaban_isian=VALUES(jawaban_isian),
       pembahasan=VALUES(pembahasan), gambar=VALUES(gambar)`,
    [id, m, k, b, t, q, opsi, idx, ans, typeof x.e === 'string' ? x.e : '', typeof x.img === 'string' ? x.img : null]);
  res.json({ ok: true });
}));

app.delete('/api/questions/:id', wrap(async (req, res) => {
  await db.query('DELETE FROM custom_questions WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
}));

/* ---------- riwayat tryout ---------- */
app.put('/api/tryouts', wrap(async (req, res) => {
  const r = req.body || {};
  const id = str(r.id, 40);
  if (!id || !Array.isArray(r.qs) || !Array.isArray(r.ans)) return bad(res, 'data tryout tidak valid');
  await db.query(
    `INSERT INTO tryout_history (id, taken_at, n_soal, benar, salah, kosong, skor, durasi_menit, detail)
     VALUES (?,?,?,?,?,?,?,?,?)
     ON DUPLICATE KEY UPDATE taken_at=VALUES(taken_at), n_soal=VALUES(n_soal), benar=VALUES(benar), salah=VALUES(salah),
       kosong=VALUES(kosong), skor=VALUES(skor), durasi_menit=VALUES(durasi_menit), detail=VALUES(detail)`,
    [id, +r.date || Date.now(), +r.n || 0, +r.correct || 0, +r.wrong || 0, +r.empty || 0, +r.score || 0, +r.dur || 0,
     JSON.stringify({ qs: r.qs, ans: r.ans })]);
  res.json({ ok: true });
}));

/* ---------- sesi belajar ---------- */
app.put('/api/sessions', wrap(async (req, res) => {
  const s = req.body || {};
  const id = str(s.id, 40), materi = str(s.materi, 255);
  if (!id || !materi || !/^\d{4}-\d{2}-\d{2}$/.test(s.date || '') || !(+s.sec > 0)) return bad(res, 'data sesi tidak valid');
  await db.query(
    `INSERT INTO study_sessions (id, tanggal, detik, materi, ts) VALUES (?,?,?,?,?)
     ON DUPLICATE KEY UPDATE tanggal=VALUES(tanggal), detik=VALUES(detik), materi=VALUES(materi), ts=VALUES(ts)`,
    [id, s.date, Math.round(+s.sec), materi, +s.ts || Date.now()]);
  res.json({ ok: true });
}));

/* ---------- state aplikasi (timer / ui / tryout berjalan) ---------- */
app.put('/api/app-state/:key', wrap(async (req, res) => {
  if (!APP_KEYS.has(req.params.key)) return bad(res, 'key tidak dikenal');
  await db.query(
    'INSERT INTO app_state (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)',
    [req.params.key, JSON.stringify(req.body.value === undefined ? null : req.body.value)]);
  res.json({ ok: true });
}));

app.delete('/api/app-state/:key', wrap(async (req, res) => {
  await db.query('DELETE FROM app_state WHERE k = ?', [req.params.key]);
  res.json({ ok: true });
}));

/* ---------- sajikan frontend (opsional: buka http://localhost:3000) ---------- */
app.use(express.static(path.join(__dirname, '..', 'frontend')));

/* ---------- error handler ---------- */
app.use('/api', (req, res) => res.status(404).json({ error: 'endpoint tidak ditemukan' }));
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'data terlalu besar' });
  if (err.type === 'entity.parse.failed') return bad(res, 'JSON tidak valid');
  const dbDown = ['ECONNREFUSED', 'ER_ACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR', 'ER_NO_SUCH_TABLE'].includes(err.code);
  res.status(dbDown ? 503 : 500).json({ error: dbDown ? 'database belum siap: ' + err.code : 'kesalahan server' });
});

app.listen(PORT, () => console.log(`STPN berjalan → http://localhost:${PORT}`));

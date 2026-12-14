/* ===== Logo & favicon (canvas) ===== */
const LOGO=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="40" height="40"><rect width="48" height="48" rx="12" fill="#000"/><rect x="1" y="1" width="46" height="46" rx="11" fill="none" stroke="#3B82F6" stroke-width="2"/><path d="M24 7 42 14 24 21 6 14z" fill="#3B82F6"/><path d="M40 15v7" stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round"/><path d="M24 22c4 3 5 9 4 15h-8c-1-6 0-12 4-15z" fill="#fff"/><circle cx="24" cy="29" r="2" fill="#3B82F6"/><path d="M20 33l-3 5 3-1zM28 33l3 5-3-1z" fill="#3B82F6"/><path d="M22.5 37.5q1.5 6 3 0z" fill="#fbbf24"/></svg>`;
(()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(im,0,0,64,64);const l=document.createElement('link');l.rel='icon';l.href=c.toDataURL('image/png');document.head.appendChild(l)};im.src='data:image/svg+xml,'+encodeURIComponent(LOGO.replace('width="40" height="40"','width="64" height="64"'))})();

/* ===== Materi: 1 baris = 1 sub-bab (judul|rumus cepat) ===== */
const MAPEL=['Matematika Tingkat Lanjut','Kimia','Fisika'],L='ABCDE';
const RAW=`#11|Matematika Tingkat Lanjut
Fungsi Komposisi & Invers|(f∘g)(x)=f(g(x)); (f∘g)⁻¹=g⁻¹∘f⁻¹; f(x)=ax+b → f⁻¹(x)=(x-b)/a
Fungsi Invers & Sifatnya|f(x)=(ax+b)/(cx+d) → f⁻¹(x)=(-dx+b)/(cx-a); f(f⁻¹(x))=x; grafik f dan f⁻¹ simetris terhadap y=x
Persamaan Lingkaran & Kedudukan Titik Garis|(x-a)²+(y-b)²=r²; x²+y²+Ax+By+C=0 → pusat(-A/2,-B/2); garis & lingkaran: D>0 memotong, D=0 menyinggung, D<0 lepas
Garis Singgung Lingkaran|Titik (x₁,y₁) pada lingkaran: (x₁-a)(x-a)+(y₁-b)(y-b)=r²; gradien m: y-b=m(x-a)±r√(1+m²)
Polinomial: Teorema Sisa & Faktor|P(x):(x-h) → sisa P(h); (x-h) faktor ⇔ P(h)=0; P(x):(ax+b) → sisa P(-b/a)
Polinomial: Akar & Operasi|ax³+bx²+cx+d=0: x₁+x₂+x₃=-b/a; x₁x₂+x₁x₃+x₂x₃=c/a; x₁x₂x₃=-d/a
Matriks: Operasi, Determinan, Invers|det(a b; c d)=ad-bc; A⁻¹=(1/det)(d -b; -c a); (AB)⁻¹=B⁻¹A⁻¹; (AB)ᵀ=BᵀAᵀ
Matriks: Persamaan Matriks|AX=B → X=A⁻¹B; XA=B → X=BA⁻¹; sistem 2 persamaan: x=Dx/D, y=Dy/D
Transformasi Geometri (Translasi, Refleksi, Rotasi, Dilatasi)|Translasi (a,b): (x+a, y+b); refleksi sb-x: (x,-y); sb-y: (-x,y); y=x: (y,x); rotasi 90°: (-y,x); dilatasi k: (kx,ky)
Barisan & Deret Aritmatika|Uₙ=a+(n-1)b; Sₙ=n/2·(2a+(n-1)b); suku tengah Uₜ=(a+Uₙ)/2
Barisan & Deret Geometri & Tak Hingga|Uₙ=a·rⁿ⁻¹; Sₙ=a(rⁿ-1)/(r-1); S∞=a/(1-r) untuk |r|<1
Statistika Data Kelompok & Peluang Dasar|x̄=Σfx/Σf; Median=Tb+((n/2-F)/f)·p; Modus=Tb+(d₁/(d₁+d₂))·p; P(A)=n(A)/n(S)
#11|Kimia
Hidrokarbon Alkana Alkena Alkuna & Isomer|Alkana CₙH₂ₙ₊₂; alkena CₙH₂ₙ; alkuna CₙH₂ₙ₋₂; isomer: rantai, posisi, fungsi
Minyak Bumi & Bilangan Oktan|Bilangan oktan = % isooktana dalam campuran dengan n-heptana; pembakaran sempurna → CO₂+H₂O; tidak sempurna → CO
Termokimia & Hukum Hess & Energi Ikatan|ΔH=ΣΔHf produk-ΣΔHf pereaksi; ΔH=Σ energi ikatan putus-Σ ikatan terbentuk; q=m·c·ΔT
Laju Reaksi & Orde Reaksi|v=k[A]ᵐ[B]ⁿ; suhu naik 10°C laju ×2: v₂=v₁·2^(ΔT/10); orde total=m+n
Kesetimbangan Kimia Kc Kp & Le Chatelier|Kc=[produk]/[pereaksi] (pangkat koefisien); Kp=Kc(RT)^Δn; Q<K → bergeser ke kanan; α=mol terurai/mol mula
Asam Basa Kuat Lemah & pH|Kuat: [H⁺]=a·M; lemah: [H⁺]=√(Ka·M); pH=-log[H⁺]; pH+pOH=14; α=√(Ka/M)
Larutan Buffer Asam & Basa|Asam: [H⁺]=Ka·(mol asam/mol garam); basa: [OH⁻]=Kb·(mol basa/mol asam konjugasi); pH=pKa+log(garam/asam)
Hidrolisis Garam|Asam kuat+basa lemah: [H⁺]=√(Kw/Kb·[G]); basa kuat+asam lemah: [OH⁻]=√(Kw/Ka·[G]); Kh=Kw/Ka
Ksp & Hubungan dengan pH|AgCl: s=√Ksp; A₂B: s=∛(Ksp/4); Q>Ksp mengendap; dari [OH⁻]: pOH=-log[OH⁻], pH=14-pOH
Sifat Koligatif Larutan & Koloid|ΔP=Xt·P°; ΔTb=Kb·m·i; ΔTf=Kf·m·i; π=MRTi; i=1+(n-1)α
#11|Fisika
Vektor|R=√(A²+B²+2AB cosθ); Aₓ=A cosθ; A_y=A sinθ; A·B=AB cosθ; |A×B|=AB sinθ
Dinamika Rotasi & Momen Inersia|τ=Iα; I=Σmr²; silinder pejal ½MR²; batang (tengah) 1/12 ML²; L=Iω; Ek rot=½Iω²
Kesetimbangan Benda Tegar|ΣF=0; Στ=0; τ=F·d·sinθ; titik berat: x=Σwx/Σw
Fluida Statis (Hidrostatis, Pascal, Archimedes)|P=ρgh; F₁/A₁=F₂/A₂; Fa=ρ_fluida·g·V_tercelup; melayang ρ_benda=ρ_fluida
Fluida Dinamis (Kontinuitas & Bernoulli)|A₁v₁=A₂v₂; P+½ρv²+ρgh=konstan; Torricelli v=√(2gh); Q=A·v
Gelombang Bunyi (Dawai & Pipa Organa)|Dawai fₙ=(n+1)v/2L; pipa terbuka fₙ=(n+1)v/2L; tertutup fₙ=(2n+1)v/4L; TI=10 log(I/I₀); Doppler f=(v±vp)/(v±vs)·fs
Gelombang Cahaya (Interferensi Difraksi)|Celah ganda: d·sinθ=nλ (terang), d·y/L=nλ; celah tunggal: a·sinθ=nλ (gelap); kisi d=1/N
Suhu Kalor Pemuaian|Q=mcΔT; Q=mL; ΔL=L₀αΔT; Asas Black: Q lepas=Q terima; K=°C+273
Termodinamika Hukum 1 & 2|ΔU=Q-W; W=PΔV; η=1-Q₂/Q₁=1-T₂/T₁; PV=nRT; ΔU=3/2 nRΔT
Alat Optik|1/f=1/s+1/s'; M=|s'/s|; P=100/f (dioptri); lup tak berakomodasi M=25/f; mikroskop M=Mob·Mok
#12|Matematika Tingkat Lanjut
Limit Fungsi Aljabar & Trigonometri|lim (x²-a²)/(x-a)=2a; lim sinx/x=1; lim tanx/x=1; lim (1-cosx)/x²=½
Limit Tak Hingga & Bentuk Tak Tentu & Kontinuitas|Pangkat sama → rasio koefisien; pembilang lebih rendah → 0; lim(√(ax²+bx+c)-√(ax²+qx+r))=(b-q)/(2√a); kontinu: lim f=f(a)
Aturan Dasar Turunan & Aturan Rantai|(xⁿ)'=nxⁿ⁻¹; (uv)'=u'v+uv'; (u/v)'=(u'v-uv')/v²; (f∘g)'=f'(g(x))·g'(x)
Turunan Fungsi Trigonometri, Eksponen, Logaritma, Implisit|(sinx)'=cosx; (cosx)'=-sinx; (tanx)'=sec²x; (eˣ)'=eˣ; (lnx)'=1/x; (aˣ)'=aˣ ln a; implisit: turunkan kedua ruas, dy/dx
Persamaan Garis Singgung & Fungsi Naik Turun & Titik Stasioner|y-y₁=m(x-x₁), m=f'(x₁); naik f'>0; turun f'<0; stasioner f'=0
Aplikasi Turunan Maksimum Minimum & Optimasi & Kecepatan|f''>0 minimum; f''<0 maksimum; v=ds/dt; a=dv/dt; optimasi: buat fungsi satu variabel lalu f'=0
Integral Tak Tentu Aturan Dasar & Trigonometri|∫xⁿdx=xⁿ⁺¹/(n+1)+C; ∫sinx dx=-cosx+C; ∫cosx dx=sinx+C; ∫eˣdx=eˣ+C; ∫1/x dx=ln|x|+C
Teknik Integral Substitusi & Parsial|Substitusi: ∫f(g)g'dx=∫f(u)du; parsial: ∫u dv=uv-∫v du (pilih u: ALIPT)
Integral Tentu & Sifatnya|∫ₐᵇf dx=F(b)-F(a); ∫ₐᵃ=0; ∫ₐᵇ=-∫ᵦₐ; ∫ₐᵇ=∫ₐᶜ+∫ᶜᵇ
Aplikasi Integral Luas Daerah Bawah & Antara Kurva|L=∫ₐᵇ|f(x)|dx; antara kurva L=∫ₐᵇ(y_atas-y_bawah)dx; parabola: L=D√D/(6a²)
Aplikasi Integral Volume Benda Putar|Sumbu-x: V=π∫ₐᵇy²dx; antara dua kurva: V=π∫(y₁²-y₂²)dx; sumbu-y: V=π∫x²dy
Dimensi Tiga Jarak & Sudut|Diagonal bidang a√2; diagonal ruang a√3; jarak titik-garis/bidang: proyeksi tegak lurus; sudut: cosθ=(a²+b²-c²)/(2ab)
Distribusi Peluang Binomial & Normal|P(X=k)=C(n,k)pᵏqⁿ⁻ᵏ; μ=np; σ²=npq; normal: z=(x-μ)/σ
Peluang: Permutasi, Kombinasi & Kejadian Majemuk|P(n,r)=n!/(n-r)!; C(n,r)=n!/(r!(n-r)!); P(A∪B)=P(A)+P(B)-P(A∩B); P(A|B)=P(A∩B)/P(B)
#12|Kimia
Struktur Atom & Konfigurasi & SPU|Aufbau, Hund, Pauli; 1s 2s 2p 3s 3p 4s 3d 4p; golongan=elektron valensi, periode=jumlah kulit; bilangan kuantum n,l,m,s
Ikatan Kimia & Bentuk Molekul VSEPR|Ion: logam+nonlogam; kovalen: PEI & PEB; VSEPR AXₙEₘ: linear 180°, trigonal 120°, tetrahedral 109,5°; gaya antarmolekul: London<dipol<ikatan H
Redoks & Penyetaraan & Sel Volta|Biloks unsur=0, O=-2, H=+1; oksidasi = biloks naik; E°sel=E°katoda-E°anoda; anoda(-) oksidasi, katoda(+) reduksi
Elektrolisis & Hukum Faraday|w=(Ar/n)·i·t/96500; Q=i·t; katoda: reduksi; anoda: oksidasi; 1 F=96500 C
Kimia Unsur Golongan|Alkali & alkali tanah: reaktivitas naik ke bawah; halogen: F₂>Cl₂>Br₂>I₂ (oksidator); gas mulia stabil; periode 3: sifat logam→nonlogam
Benzena & Turunannya & Polimer|C₆H₆; reaksi substitusi (nitrasi, halogenasi, alkilasi); turunan: fenol, toluena, anilin; polimer adisi vs kondensasi
#12|Fisika
Listrik Statis Coulomb & Kapasitor|F=kq₁q₂/r²; E=kq/r²; V=kq/r; C=Q/V; seri 1/C=Σ1/Cᵢ; paralel C=ΣCᵢ; W=½CV²
Listrik Dinamis Ohm & Kirchhoff|V=IR; Rs=ΣR; 1/Rp=Σ1/R; P=VI=I²R; Kirchhoff I: ΣI masuk=ΣI keluar; II: ΣE+ΣIR=0
Medan Magnet & Gaya Lorentz|Kawat lurus B=μ₀I/2πa; lingkaran B=μ₀I/2a; solenoida B=μ₀nI; F=BIL sinθ; F=qvB sinθ
Induksi Elektromagnetik Faraday Lenz|ε=-N dΦ/dt; ε=BLv; Φ=BA cosθ; trafo Vp/Vs=Np/Ns
Arus Bolak Balik AC|Xₗ=ωL; X_c=1/ωC; Z=√(R²+(Xₗ-X_c)²); resonansi Xₗ=X_c, f=1/(2π√LC); P=VI cosφ
Fisika Kuantum Fotolistrik|E=hf=hc/λ; Ek=hf-W₀; λ=h/p; Wien λmax·T=2,9×10⁻³; P=eσAT⁴
Fisika Inti Radioaktivitas|N=N₀(½)^(t/T); A=λN; λ=0,693/T; E=Δm×931 MeV
Relativitas Khusus|γ=1/√(1-v²/c²); t=γt₀; L=L₀/γ; E=mc²; penjumlahan kecepatan (v₁+v₂)/(1+v₁v₂/c²)`;
const MATERI=[];let _k,_m;RAW.split('\n').forEach(l=>{if(l[0]=='#'){[_k,_m]=l.slice(1).split('|');_k=+_k}else{const i=l.indexOf('|'),b=l.slice(0,i).trim();MATERI.push({k:_k,m:_m,b,r:l.slice(i+1).trim(),id:_k+'|'+b})}});

/* ===== Supabase (Postgres + Auth) ===== */
// Isi dengan data dari Supabase → Project Settings → API
const SUPABASE_URL="https://unzcwrhgbbfqqrwrpgoz.supabase.co";
const SUPABASE_ANON_KEY="sb_publishable_uRSzz-tXmYLhanvbAV9FmQ_prTGAmd4";
const sb=typeof supabase!=='undefined'?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const ok=r=>{if(r.error)throw new Error(r.error.message);return r.data};
let USER=null;                                   // user yang sedang login (null = belum login)
const uid=()=>{if(!USER)throw new Error('Belum login');return USER.id};
// ambil semua baris MILIK user (Supabase membatasi 1000 baris per request)
async function all(table,cols,order){const u=uid();let out=[],from=0;for(;;){const d=ok(await sb.from(table).select(cols).eq('user_id',u).order(order).range(from,from+999));out=out.concat(d);if(d.length<1000)return out;from+=1000}}
const $=s=>document.querySelector(s);
let P={},CQ=[],HIST=[],SESS=[],NOTES={},view='dash',bankTab='list',editId=null,IMG=null,BF={m:'',k:'',b:''},TO=null,RES=null,AC=null,OPEN={},LF=null,PR=null;
const T={dur:3600,left:3600,run:false,end:0,started:false,sig:null,sel:''};
const fail=e=>{console.error(e);toast('Gagal menyimpan ke Supabase: '+e.message)};
const qRow=x=>({id:x.id,mapel:x.m,kelas:x.k,bab:x.b,tipe:x.t==='isian'?'isian':'pg',soal:x.q,opsi:x.t==='isian'?null:x.o,
  jawaban_idx:x.t==='isian'?-1:x.a,jawaban_isian:x.t==='isian'?x.ans:null,pembahasan:x.e||'',gambar:x.img||null});
const rowQ=r=>r.tipe==='isian'?{id:r.id,m:r.mapel,k:r.kelas,b:r.bab,t:'isian',q:r.soal,e:r.pembahasan||'',img:r.gambar,ans:r.jawaban_isian||'',o:[],a:-1}
  :{id:r.id,m:r.mapel,k:r.kelas,b:r.bab,t:'pg',q:r.soal,e:r.pembahasan||'',img:r.gambar,o:r.opsi||[],a:r.jawaban_idx};
// put/del: simpan / hapus satu record milik user yang login
const put=async(st,k,v)=>{try{const u=uid();
  if(st==='prog')ok(await sb.from('progress_materi').upsert({user_id:u,materi_id:k},{onConflict:'user_id,materi_id'}));
  else if(st==='notes'){v===''?ok(await sb.from('notes').delete().eq('user_id',u).eq('materi_id',k)):ok(await sb.from('notes').upsert({user_id:u,materi_id:k,content:v},{onConflict:'user_id,materi_id'}))}
  else if(st==='q')ok(await sb.from('custom_questions').upsert({...qRow(v),user_id:u},{onConflict:'user_id,id'}));
  else if(st==='to')ok(await sb.from('tryout_history').upsert({user_id:u,id:v.id,taken_at:v.date,n_soal:v.n,benar:v.correct,salah:v.wrong,kosong:v.empty,skor:v.score,durasi_menit:v.dur,detail:{qs:v.qs,ans:v.ans}},{onConflict:'user_id,id'}));
  else if(st==='ses')ok(await sb.from('study_sessions').upsert({user_id:u,id:v.id,tanggal:v.date,detik:v.sec,materi:v.materi,ts:v.ts},{onConflict:'user_id,id'}));
}catch(e){fail(e)}};
const del=async(st,k)=>{try{const u=uid();
  if(st==='prog')ok(await sb.from('progress_materi').delete().eq('user_id',u).eq('materi_id',k));
  else if(st==='q')ok(await sb.from('custom_questions').delete().eq('user_id',u).eq('id',k));
}catch(e){fail(e)}};
// state aplikasi (timer, tampilan, tryout berjalan) → tabel app_state, per user
const setApp=async(k,v)=>{try{ok(await sb.from('app_state').upsert({user_id:uid(),k,v},{onConflict:'user_id,k'}))}catch(e){console.warn('app_state',e.message)}};
const delApp=async k=>{try{ok(await sb.from('app_state').delete().eq('user_id',uid()).eq('k',k))}catch(e){console.warn('app_state',e.message)}};
let _ap={},_apv={};const setAppD=(k,v,ms=600)=>{clearTimeout(_ap[k]);_apv[k]=v;_ap[k]=setTimeout(()=>{delete _apv[k];setApp(k,v)},ms)};

/* ===== Helpers ===== */
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function fmt(s){return esc(s).replace(/\$/g,'').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,'($1)/($2)').replace(/\\sqrt\{([^}]*)\}/g,'√($1)').replace(/\\cdot/g,'·').replace(/\\times/g,'×').replace(/\\infty/g,'∞').replace(/\\pi/g,'π').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/\^(-?\w)/g,'<sup>$1</sup>').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/_(\w)/g,'<sub>$1</sub>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const sg=n=>n<0?''+n:'+'+n,fmtT=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hidden');clearTimeout(tt);tt=setTimeout(()=>t.classList.add('hidden'),2400)}
function modal(h){$('#mbox').innerHTML=h;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden')}
function beep(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();[880,1100,1320].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.25;o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.start(t);o.stop(t+.25)})}catch(e){}}

/* ===== Soal default otomatis (jawaban dihitung program) ===== */
const fm=(k,p)=>MATERI.find(x=>x.k==k&&x.b.startsWith(p));
function mkQ(k,p,q,c,w,e){const x=fm(k,p),o=shuf([c,...[...new Set(w)].filter(z=>z!==c).slice(0,4)]);return{m:x.m,k,b:x.b,q,o,a:o.indexOf(c),e}}
function mkN(k,p,q,c,e,u='',s){const r=x=>Math.round(x*100)/100;c=r(c);s=s||(Math.abs(c)>=20?Math.round(Math.abs(c)/10):1);
  const w=shuf([c+s,c-s,c+2*s,c-2*s,c+3*s,c-3*s,c*2,c/2].map(r).filter(x=>x!==c&&isFinite(x)&&(c<=0||x>=0)));return{...mkQ(k,p,q,c+u,w.map(x=>x+u),e),val:c}}
const comb=(n,r)=>r==2?n*(n-1)/2:n*(n-1)*(n-2)/6,EP={Mg:-2.37,Zn:-.76,Fe:-.44,Cu:.34,Ag:.8};
const G=[
()=>{const a=R(2,5),b=R(1,6),c=R(2,4),d=R(1,5),x=R(1,4),g=c*x+d;return mkN(11,'Fungsi Komposisi',`Diketahui f(x)=${a}x+${b} dan g(x)=${c}x+${d}. Nilai (f∘g)(${x}) adalah…`,a*g+b,`g(${x})=${g}; f(${g})=${a*g+b}.`)},
()=>{const a=R(1,3),b=R(-4,4),c=R(-5,5),d=R(-6,6),h=R(1,3),v=a*h**3+b*h*h+c*h+d;return mkN(11,'Polinomial: Teorema',`Sisa pembagian P(x)=${a}x^3${sg(b)}x^2${sg(c)}x${sg(d)} oleh (x−${h}) adalah…`,v,`Teorema sisa: P(${h})=${v}.`)},
()=>{const a=R(1,6),b=R(1,6),c=R(1,6),d=R(1,6);return mkN(11,'Matriks: Operasi',`Determinan matriks A = (${a} ${b}; ${c} ${d}) adalah…`,a*d-b*c,`det = ad − bc = ${a}·${d} − ${b}·${c}.`)},
()=>{const n=R(3,10);return mkN(11,'Hidrokarbon',`Rumus umum alkana C_nH_{2n+2}. Jumlah atom H pada alkana dengan ${n} atom C adalah…`,2*n+2,`2(${n})+2 = ${2*n+2}.`)},
()=>{const x=R(-300,-100),y=R(-200,200);return mkN(11,'Termokimia',`Diketahui A → B ΔH=${x} kJ dan B → C ΔH=${y} kJ. ΔH untuk A → C adalah…`,x+y,`Hukum Hess: ${x} + (${y}) = ${x+y} kJ.`,' kJ',40)},
()=>{const a=pick([1,2]),b=pick([1,2,5]),k=R(2,9),c=k*a*a*b;return mkN(11,'Kesetimbangan Kimia',`Pada kesetimbangan 2A + B ⇌ C, konsentrasi A=${a} M, B=${b} M, C=${c} M. Nilai Kc adalah…`,k,`Kc = [C]/([A]²[B]) = ${c}/(${a*a}·${b}) = ${k}.`)},
()=>{const n=R(2,5),t=pick(['HCl','NaOH']);return mkN(11,'Asam Basa',`pH larutan ${t} 10^{-${n}} M adalah…`,t=='HCl'?n:14-n,t=='HCl'?`pH = −log 10^{-${n}} = ${n}.`:`pOH=${n}, pH=14−${n}=${14-n}.`)},
()=>{const[a,g,p]=pick([[10,1,4],[1,1,5],[1,10,6],[1,100,7]]);return mkN(11,'Larutan Buffer',`Campuran ${a} mmol CH_3COOH dan ${g} mmol CH_3COONa (Ka=10^{-5}) membentuk buffer. pH campuran adalah…`,p,`[H^+] = Ka × ${a}/${g}; pH = ${p}.`)},
()=>{const n=R(2,5);return mkQ(11,'Ksp',`Kelarutan AgCl dalam air adalah 10^{-${n}} M. Nilai Ksp AgCl adalah…`,`10^{-${2*n}}`,[`10^{-${n}}`,`10^{-${2*n+1}}`,`10^{-${n+1}}`,`10^{-${2*n-1}}`,`10^{-${3*n}}`],`Ksp = s·s = 10^{-${2*n}}.`)},
()=>{const h=R(2,30);return mkN(11,'Fluida Statis',`Tekanan hidrostatis pada kedalaman ${h} m dalam air (ρ=1000 kg/m^3, g=10 m/s^2) adalah…`,10*h,`P=ρgh=1000·10·${h}=${10000*h} Pa = ${10*h} kPa.`,' kPa')},
()=>{const f=R(2,50),l=R(1,10);return mkN(11,'Gelombang Bunyi',`Gelombang berfrekuensi ${f} Hz dengan panjang gelombang ${l} m memiliki cepat rambat…`,f*l,`v = λ·f = ${l}·${f}.`,' m/s')},
()=>{const t=pick([500,600,800,1000]),k=R(2,8),t2=t*k/10;return mkN(11,'Termodinamika',`Mesin Carnot bersuhu tinggi ${t} K dan suhu rendah ${t2} K. Efisiensinya adalah…`,(10-k)*10,`η = 1 − ${t2}/${t} = ${(10-k)*10}%.`,' %',10)},
()=>{const c=R(1,4),r=R(1,5);return mkN(12,'Limit Tak Hingga',`Nilai lim x→∞ (${r*c}x^2+${R(1,9)}x)/(${c}x^2+${R(1,9)}) adalah…`,r,`Pangkat tertinggi sama: ${r*c}/${c} = ${r}.`)},
()=>{const a=R(1,3),h=R(1,4),c=R(1,20);return mkN(12,'Aplikasi Turunan',`Nilai minimum f(x)=${a}x^2${sg(-2*a*h)}x${sg(c)} adalah…`,c-a*h*h,`f'(x)=0 → x=${h}; f(${h})=${c-a*h*h}.`)},
()=>{const a=R(1,3),b=R(1,4),x=R(1,3);return mkN(12,'Aturan Dasar',`Jika f(x)=${a}x^3+${b}x^2, maka f'(${x}) adalah…`,3*a*x*x+2*b*x,`f'(x)=${3*a}x^2+${2*b}x → f'(${x})=${3*a*x*x+2*b*x}.`)},
()=>{const t=R(1,5),k=R(1,6);return mkN(12,'Integral Tentu',`Nilai ∫ dari 0 sampai ${t} untuk (2x+${k}) dx adalah…`,t*t+k*t,`[x^2+${k}x] dari 0 ke ${t} = ${t*t+k*t}.`)},
()=>{const n=R(5,9),r=pick([2,3]);return mkN(12,'Peluang',`Dari ${n} siswa dipilih ${r} orang sebagai pengurus tanpa memperhatikan urutan. Banyak cara memilih adalah…`,comb(n,r),`C(${n},${r}) = ${comb(n,r)}.`)},
()=>{const x=pick([['Mn pada KMnO_4',7],['Cr pada K_2Cr_2O_7',6],['S pada H_2SO_4',6],['N pada HNO_3',5],['Cl pada KClO_3',5],['P pada H_3PO_4',5]]);return mkN(12,'Redoks',`Bilangan oksidasi ${x[0]} adalah…`,x[1],`Jumlah biloks senyawa netral = 0, sehingga biloks = +${x[1]}.`)},
()=>{const[a,c]=shuf(Object.keys(EP)).slice(0,2).sort((p,q)=>EP[p]-EP[q]);return mkN(12,'Redoks',`Diketahui E° ${a}=${EP[a]} V dan E° ${c}=${EP[c]} V. E°sel dari sel Volta ${a}|${c} adalah…`,EP[c]-EP[a],`E°sel = E°katoda − E°anoda = ${EP[c]} − (${EP[a]}).`,' V',.2)},
()=>{const x=pick([['Rumus molekul benzena adalah…','C_6H_6',['C_6H_{12}','C_6H_{14}','C_5H_6','C_7H_8'],'Benzena: 6 atom C dan 6 atom H.'],['Reaksi benzena dengan Br_2 (katalis FeBr_3) disebut reaksi…','substitusi',['adisi','eliminasi','oksidasi','polimerisasi'],'Benzena stabil sehingga bereaksi lewat substitusi.'],['Senyawa turunan benzena yang mengandung gugus −OH adalah…','fenol',['toluena','anilin','stirena','benzaldehida'],'Fenol = benzena dengan gugus hidroksil.']]);return mkQ(12,'Benzena',x[0],x[1],x[2],x[3])},
()=>{const[a,b,p]=pick([[6,3,2],[12,4,3],[20,5,4],[30,6,5],[10,10,5],[12,6,4]]);return mkN(12,'Listrik Dinamis',`Dua resistor ${a} Ω dan ${b} Ω dirangkai paralel. Hambatan penggantinya adalah…`,p,`Rp = (${a}·${b})/(${a}+${b}) = ${p} Ω.`,' Ω')},
()=>{const r=pick([4,10,20,25,50,100]),v=R(1,5)*10;return mkN(12,'Listrik Dinamis',`Sebuah resistor ${r} Ω dipasang pada tegangan ${v} V. Daya yang diserap adalah…`,v*v/r,`P = V²/R = ${v*v}/${r} = ${v*v/r} W.`,' W')},
()=>{const B=R(1,5),I=R(2,6),l=R(1,5);return mkN(12,'Medan Magnet',`Kawat sepanjang ${l} m dialiri arus ${I} A tegak lurus medan magnet ${B} T. Gaya Lorentz yang dialami kawat adalah…`,B*I*l,`F = B·I·L = ${B}·${I}·${l}.`,' N')},
()=>{const t=R(2,10),n=R(1,4),N0=16*R(1,8);return mkN(12,'Fisika Inti',`Waktu paruh suatu unsur ${t} hari. Mula-mula tersedia ${N0} gram. Setelah ${n*t} hari, massa yang tersisa adalah…`,N0/2**n,`Terjadi ${n} kali waktu paruh: ${N0}/2^${n} = ${N0/2**n} g.`,' g')},
()=>{const m=pick([1,2]),n=pick([1,2]);return mkN(11,'Laju Reaksi',`Reaksi A + B → C berorde ${m} terhadap A dan berorde ${n} terhadap B. Jika konsentrasi A dan B masing-masing dilipatkan 2, laju reaksi menjadi … kali semula`,2**(m+n),`Laju ∝ 2^${m}·2^${n} = ${2**(m+n)} kali.`)},
()=>{const j=R(1,4);return mkN(11,'Laju Reaksi',`Setiap kenaikan suhu 10°C, laju reaksi menjadi 2 kali semula. Jika suhu dinaikkan ${10*j}°C, laju reaksi menjadi … kali semula`,2**j,`2^(${10*j}/10) = ${2**j} kali.`)},
()=>{const m=pick([1,3]);return mkN(11,'Hidrolisis',`Larutan CH_3COONa 10^{-${m}} M (Ka CH_3COOH = 10^{-5}) memiliki pH sebesar…`,m==1?9:8,`[OH^-]=√(Kw/Ka·M) → pOH=${(9+m)/2}, pH=${14-(9+m)/2}.`)},
()=>{const j=R(1,5);return mkN(11,'Sifat Koligatif',`Sebanyak ${18*j} gram glukosa (Mr=180) dilarutkan dalam 100 gram air (Kf=1,86 °C/m). Penurunan titik beku larutan adalah… °C`,1.86*j,`m=(${18*j}/180)/0,1=${j} molal; ΔTf=Kf·m=${(1.86*j).toFixed(2)}.`,'',.5)},
()=>{const m=pick([1,3,5]);return mkN(11,'Asam Basa',`Larutan CH_3COOH 10^{-${m}} M (Ka=10^{-5}) memiliki pH…`,(5+m)/2,`[H^+]=√(Ka·M)=√(10^{-${5+m}}); pH=${(5+m)/2}.`)},
()=>{const x=pick([[11,'Na',1],[12,'Mg',2],[13,'Al',3],[15,'P',5],[16,'S',6],[17,'Cl',7]]);return mkN(12,'Struktur Atom',`Unsur ${x[1]} memiliki nomor atom ${x[0]}. Jumlah elektron valensinya adalah…`,x[2],`Kulit terluar berisi ${x[2]} elektron (golongan ${x[2]}A).`)},
()=>{const x=pick([['BF_3','trigonal planar'],['CH_4','tetrahedral'],['H_2O','bentuk V (bengkok)'],['NH_3','piramida trigonal'],['CO_2','linear']]),A=['trigonal planar','tetrahedral','bentuk V (bengkok)','piramida trigonal','linear'];return mkQ(12,'Ikatan Kimia',`Bentuk molekul ${x[0]} menurut teori VSEPR adalah…`,x[1],A.filter(a=>a!==x[1]),`Dari jumlah PEI dan PEB atom pusat, ${x[0]} berbentuk ${x[1]}.`)},
()=>{const j=pick([1,2,4]);return mkN(12,'Elektrolisis',`Elektrolisis larutan CuSO_4 dengan muatan ${j} Faraday. Massa Cu (Ar=63,5) yang mengendap di katoda adalah… gram`,31.75*j,`Cu^{2+}+2e → Cu; mol e=${j}; massa=(${j}/2)·63,5=${31.75*j} g.`,'',10)},
()=>{const x=pick([['Bilangan oktan menyatakan persentase … dalam bensin','isooktana',['n-heptana','etanol','benzena','metana'],'Oktan 100 = isooktana murni, oktan 0 = n-heptana.'],['Fraksi minyak bumi dengan titik didih paling tinggi adalah…','residu (aspal)',['LPG','bensin','kerosin','solar'],'Fraksi berat berantai panjang → titik didih tinggi.']]);return mkQ(11,'Minyak Bumi',x[0],x[1],x[2],x[3])},
()=>{const x=pick([['Halogen dengan sifat oksidator paling kuat adalah…','F_2',['Cl_2','Br_2','I_2','At_2'],'Daya oksidasi halogen menurun dari F ke I.'],['Unsur periode ketiga yang bersifat amfoter adalah…','Al',['Na','Mg','Si','Cl'],'Al dan oksidanya bersifat amfoter.']]);return mkQ(12,'Kimia Unsur',x[0],x[1],x[2],x[3])}
];
const genQ=()=>{const tm=pick(MAPEL);let x;for(let i=0;i<40;i++){x=pick(G)();if(x.m===tm)break}return x.val!==undefined&&Math.random()<.3?{m:x.m,k:x.k,b:x.b,q:x.q+' (isian — tulis angkanya saja)',t:'isian',ans:String(x.val),e:x.e}:x};


/* ===== Timer belajar (state global) ===== */
const tLeft=()=>T.run?Math.max(0,Math.round((T.end-Date.now())/1000)):T.left,tName=()=>T.sel===''?'-':MATERI[T.sel].b;
const tSave=()=>setApp('timer',{left:tLeft(),run:T.run,end:T.end,started:T.started,sel:T.sel});
function tSel(v){T.sel=v;tSave();tUI()}
function tStart(){if(T.run)return;if(T.sel===''){const s=$('#tsel');if(s){s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}return toast('Pilih materi yang dipelajari dulu')}
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}T.run=true;T.started=true;T.end=Date.now()+T.left*1000;tSave();tUI()}
function tPause(){T.left=tLeft();T.run=false;tSave();tUI()}
function tReset(){T.run=false;T.started=false;T.left=T.dur;tSave();tUI()}
function tStop(){const el=T.dur-tLeft();if(el>=30){logSession(el);toast(`Tersimpan ${Math.round(el/60)} menit belajar`)}tReset();if(view==='dash')go()}
function logSession(sec){const e={id:'s'+Date.now(),date:dk(),sec,materi:tName(),ts:Date.now()};SESS.push(e);put('ses',e.id,e)}
function finishSession(silent){logSession(T.dur);const n=tName();T.run=false;T.started=false;T.left=T.dur;tSave();if(!silent)beep();
  modal(`<div class="text-5xl mb-3">🎉</div><h2 class="text-xl font-bold mb-1">Sesi Selesai!</h2><p class="text-zinc-400 mb-4">60 menit belajar <b>${esc(n)}</b> tersimpan untuk streak harianmu.</p><button class="btn pri" onclick="closeModal()">Lanjut</button>`);if(view==='dash')go();else tUI()}
function ctl(){return(T.run?`<button class="btn pri" onclick="tPause()">⏸ PAUSE</button>`:`<button class="btn pri" onclick="tStart()">▶ ${T.started?'LANJUT':'START'}</button>`)+`<button class="btn" onclick="tReset()">↺ RESET</button>`+(T.started?`<button class="btn" style="color:#f87171" onclick="tStop()">■ SELESAI</button>`:'')}
function tUI(){const l=tLeft(),t=fmtT(l),set=(s,h)=>{const e=$(s);if(e)e.innerHTML=h};
  set('#tdisp',t);set('#mini3',TO?'📝 '+fmtT(toLeft()):'⏱ '+t);const b=$('#tbar');if(b)b.style.width=(T.dur-l)/T.dur*100+'%';
  set('#mini',`⏱ <b>${t}</b> <span class="text-xs text-zinc-500">${T.run?'· belajar':T.started?'· dijeda':'· siap'}</span>`);
  set('#mini2',TO?`📝 Tryout: <b>${fmtT(toLeft())}</b>`:'');set('#totmr',TO?fmtT(toLeft()):'');
  set('#tstat',T.run?`🟢 Sedang Belajar: <b>${esc(tName())}</b>`:T.started?`⏸ Dijeda — ${esc(tName())}`:'Pilih materi, lalu tekan START');
  const s=$('#tsel');if(s)s.disabled=T.started;
  const sig=T.run+'|'+T.started;if(sig!==T.sig){T.sig=sig;set('#tctl',ctl())}}
const toLeft=()=>Math.max(0,Math.round((TO.end-Date.now())/1000));
function tick(){if(!USER)return;if(T.run&&tLeft()<=0)finishSession();if(TO&&toLeft()<=0)submitTO(true);tUI()}

/* ===== Layout & navigasi ===== */
const prog=k=>{const a=MATERI.filter(x=>x.k==k),d=a.filter(x=>P[x.id]).length;return{n:a.length,d,p:Math.round(d/a.length*100)}};
function updCounts(){[11,12].forEach(k=>{const p=prog(k),e=$('#pc'+k),s=$('#sp'+k);if(e)e.textContent=`${p.d}/${p.n} · ${p.p}%`;if(s)s.textContent=p.p+'%'})}
function drawer(o){$('#side').classList.toggle('-translate-x-full',!o);$('#bk').classList.toggle('hidden',!o)}
function side(){const nv=(v,i,t)=>`<button class="nav ${view===v?'on':''}" onclick="go('${v}');drawer(0)">${i} ${t}</button>`;
  $('#side').innerHTML=`<div class="flex items-center gap-3 mb-4">${LOGO}<div><div class="font-extrabold tracking-widest text-lg leading-none">STPN</div><div class="text-[11px] text-zinc-500">SMK to PTN</div></div></div>
  <div class="card p-3 mb-3 text-sm"><div id="mini"></div><div id="mini2" class="text-xs text-blue-400 mt-1"></div></div>
  ${nv('dash','🏠','Dashboard')}${nv('mat','📚','Materi')}${nv('bank','📝','Bank Soal')}${nv('to','🎯','Tryout UTBK')}
  <div class="text-xs text-zinc-500 mt-4 px-3">Progress · Kelas 11: <b id="sp11" class="text-blue-400"></b> · Kelas 12: <b id="sp12" class="text-blue-400"></b></div>
  <div class="mt-auto pt-4 flex flex-col gap-2"><div class="text-xs text-zinc-500 truncate" title="${esc(USER?USER.email:'')}">👤 ${esc(USER?USER.email:'')}</div><button class="btn" onclick="logout()">⎋ Logout</button></div>`;updCounts();tUI()}
const saveUI=()=>setAppD('ui',{view,bankTab:bankTab=='add'?'list':bankTab,BF,OPEN});
function go(v){if(!USER)return;const ch=v&&v!==view;if(v)view=v;side();$('#main').innerHTML='<div class="view max-w-5xl">'+{dash,mat,bank,to:tryout}[view]()+'</div>';T.sig=null;tUI();updCounts();if(ch){scrollTo(0,0);$('#main').scrollTop=0}
  saveUI();if(TO){window._hadTO=true;setAppD('to',TO,1000)}else if(window._hadTO){window._hadTO=false;clearTimeout(_ap.to);delete _apv.to;delApp('to')}}

/* ===== Dashboard ===== */
function streak(){const m={};SESS.forEach(l=>{m[l.date]=(m[l.date]||0)+l.sec});let d=new Date(),n=0;if((m[dk(d)]||0)<60)d.setDate(d.getDate()-1);while((m[dk(d)]||0)>=60){n++;d.setDate(d.getDate()-1)}return[n,Math.round((m[dk()]||0)/60),m]}
function heat(m){const t=new Date();t.setHours(0,0,0,0);const W=26,s=new Date(t);s.setDate(t.getDate()-t.getDay()-(W-1)*7);let h='';
  for(let i=0;i<W*7;i++){const d=new Date(s);d.setDate(s.getDate()+i);if(d>t){h+='<i style="background:transparent"></i>';continue}const mn=(m[dk(d)]||0)/60,c=mn<1?'#1f1f1f':mn<30?'#1e3a8a':mn<60?'#1d4ed8':mn<120?'#3B82F6':'#93c5fd';h+=`<i title="${dk(d)}: ${Math.round(mn)} menit" style="background:${c}"></i>`}
  return`<div class="overflow-x-auto pb-1"><div class="heat">${h}</div></div><div class="flex items-center gap-1 text-[10px] text-zinc-500 mt-2">Sedikit ${['#1f1f1f','#1e3a8a','#1d4ed8','#3B82F6','#93c5fd'].map(c=>`<i class="inline-block w-3 h-3 rounded-sm" style="background:${c}"></i>`).join('')} Banyak</div>`}
function dash(){const[st,today,m]=streak(),last=HIST[HIST.length-1],tot=Object.keys(m).length;
  const pb=k=>{const p=prog(k);return`<div class="card p-5"><div class="flex justify-between items-end mb-3"><b>Kelas ${k}</b><span class="text-3xl font-bold text-blue-400">${p.p}%</span></div><div class="bar"><div style="width:${p.p}%"></div></div><div class="text-xs text-zinc-500 mt-2">${p.d} dari ${p.n} sub-bab selesai</div></div>`};
  const grp=MATERI.map((x,i)=>[x,i]);let opts='<option value="">— Pilih materi yang dipelajari —</option>';
  [11,12].forEach(k=>MAPEL.forEach(mp=>{opts+=`<optgroup label="Kelas ${k} · ${mp}">`+grp.filter(([x])=>x.k==k&&x.m==mp).map(([x,i])=>`<option value="${i}" ${String(T.sel)===String(i)?'selected':''}>${esc(x.b)}</option>`).join('')+'</optgroup>'}));
  return`<div class="flex items-center gap-4 mb-6">${LOGO.replace('width="40" height="40"','width="64" height="64"')}<div><h1 class="text-3xl font-extrabold tracking-widest">STPN</h1><p class="text-zinc-500 text-sm">SMK to PTN · Kelas 11 & 12 Complete 🚀</p></div></div>
  <div class="card p-6 mb-4"><div class="text-xs text-zinc-500 mb-1">STUDY TIMER · 1 JAM</div><div id="tdisp" class="text-5xl sm:text-6xl md:text-8xl font-extrabold text-blue-400 tracking-tight">60:00</div>
  <div class="bar my-4"><div id="tbar" style="width:0"></div></div><div id="tstat" class="mb-3 text-sm"></div>
  <select id="tsel" class="mb-4 md:w-[28rem]" onchange="tSel(this.value)">${opts}</select><div id="tctl" class="flex flex-wrap gap-2"></div></div>
  <div class="grid md:grid-cols-2 gap-4 mb-4">${pb(11)}${pb(12)}</div>
  <div class="grid md:grid-cols-3 gap-4 mb-4"><div class="card p-5"><div class="text-xs text-zinc-500">🔥 Streak Belajar</div><div class="text-3xl font-bold mt-1">${st} hari</div><div class="text-xs text-zinc-500 mt-1">Hari ini: ${today} menit</div></div>
  <div class="card p-5"><div class="text-xs text-zinc-500">📅 Total Hari Belajar</div><div class="text-3xl font-bold mt-1">${tot}</div><div class="text-xs text-zinc-500 mt-1">${SESS.length} sesi</div></div>
  <div class="card p-5"><div class="text-xs text-zinc-500">🎯 Skor Tryout Terakhir</div><div class="text-3xl font-bold mt-1">${last?last.score:'-'}</div><div class="text-xs text-zinc-500 mt-1">${last?`${last.correct}/${last.n} benar`:'Belum ada tryout'}</div></div></div>
  <div class="card p-5"><div class="text-xs text-zinc-500 mb-3">Aktivitas belajar 26 minggu terakhir</div>${heat(m)}</div>`}

/* ===== Materi (accordion Kelas → Mapel → Bab, state buka/tutup tersimpan) ===== */
const op=(k,d)=>(OPEN[k]===undefined?d:OPEN[k])?'open':'';
function mat(){return`<h1 class="text-xl md:text-2xl font-bold mb-4">Materi · ${MATERI.length} Sub-bab</h1>`+[11,12].map(k=>`<details class="card mb-3" data-key="k${k}" ${op('k'+k,k==11)}><summary class="p-4 cursor-pointer font-semibold flex justify-between gap-2">📘 Kelas ${k}<span id="pc${k}" class="text-xs text-zinc-400 font-normal"></span></summary><div class="px-2 md:px-3 pb-3">`+
  MAPEL.map(mp=>{const a=MATERI.map((x,i)=>[x,i]).filter(([x])=>x.k==k&&x.m==mp);return`<details class="mb-2 border border-[#262626] rounded-xl" data-key="k${k}|${esc(mp)}" ${op('k'+k+'|'+mp,false)}><summary class="p-3 cursor-pointer text-sm font-medium text-blue-400 flex justify-between gap-2">${mp}<span class="text-xs text-zinc-500">${a.length} bab</span></summary><div class="px-1 md:px-2 pb-2">`+
  a.map(([x,i])=>`<details class="rounded-lg hover:bg-white/5" data-key="${esc(x.id)}" ${op(x.id,false)}><summary class="flex items-center gap-3 p-2 cursor-pointer"><input type="checkbox" ${P[x.id]?'checked':''} onclick="event.stopPropagation()" onchange="chkP(${i},this)"><span class="flex-1 min-w-0 text-sm ${P[x.id]?'line-through text-zinc-500':''}">${esc(x.b)}</span></summary>
  <div class="p-2 md:p-3 pt-1"><div class="text-xs text-zinc-500 mb-1">⚡ Rumus cepat</div><pre class="bg-black/40 p-3 rounded-lg whitespace-pre-wrap text-xs text-blue-200 mb-3 font-sans">${esc(x.r.split('; ').join('\n'))}</pre>
  <div class="text-xs text-zinc-500 mb-1">📝 Catatan pribadi</div><textarea rows="3" oninput="note(${i},this)" placeholder="Tulis catatan…">${esc(NOTES[x.id]||'')}</textarea><div class="text-[11px] text-zinc-600 mt-1" id="ns${i}"></div></div></details>`).join('')+'</div></details>'}).join('')+'</div></details>').join('')}
async function chkP(i,el){const id=MATERI[i].id;if(el.checked)P[id]=true;else delete P[id];el.nextElementSibling.classList.toggle('line-through',el.checked);el.nextElementSibling.classList.toggle('text-zinc-500',el.checked);updCounts();if(el.checked)await put('prog',id,true);else await del('prog',id)}
const nt={};let _np={};function note(i,el){const id=MATERI[i].id;NOTES[id]=el.value;_np[id]=el.value;clearTimeout(nt[i]);nt[i]=setTimeout(async()=>{delete _np[id];await put('notes',id,el.value);const s=$('#ns'+i);if(s)s.textContent='✓ Tersimpan '+new Date().toLocaleTimeString('id-ID')},400)}

/* ===== Bank Soal ===== */
const isIsi=q=>q.t==='isian',filled=a=>a!==null&&a!==undefined&&a!=='',nrm=s=>String(s).toLowerCase().replace(/\s+/g,'').replace(/,/g,'.');
function isOk(q,a){if(!filled(a))return false;if(!isIsi(q))return a===q.a;const u=nrm(a);return String(q.ans).split(';').some(k=>{k=nrm(k);if(!k)return false;if(u===k)return true;const num=/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/,x=parseFloat(u),y=parseFloat(k);return num.test(u)&&num.test(k)&&Math.abs(x-y)<=1e-6*Math.max(1,Math.abs(y))})}
const babOpts=(m,k,s)=>MATERI.filter(x=>x.m==m&&x.k==k).map(x=>`<option ${x.b==s?'selected':''}>${esc(x.b)}</option>`).join('');
const sel=(id,a,v,ex='')=>`<select id="${id}" ${ex}>${a.map(x=>`<option ${x==v?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
const selV=(id,a,v,ex='')=>`<select id="${id}" ${ex}>${a.map(([x,t])=>`<option value="${x}" ${x==v?'selected':''}>${t}</option>`).join('')}</select>`;
const okF=x=>(!BF.m||x.m==BF.m)&&(!BF.k||x.k==BF.k)&&(!BF.b||x.b==BF.b);
function setBF(f,v){BF[f]=v;if(f!='b')BF.b='';if(bankTab=='prac')PR=null;go()}
const TABS=[['list','Daftar Soal (Semua)'],['add','Tambah Soal Baru'],['prac','Latihan Soal']];
function bank(){const tabs=`<div class="flex flex-wrap gap-2 mb-5">${TABS.map(([k,t])=>`<button class="btn ${bankTab==k?'pri':''}" onclick="${k=='add'?'newQ()':`bankTab='${k}';editId=null;IMG=null;go()`}">${k=='add'&&editId?'Edit Soal':t}</button>`).join('')}</div>`,h=`<h1 class="text-xl md:text-2xl font-bold mb-4">Bank Soal</h1>${tabs}`;
  if(bankTab=='add')return h+form();return h+filt()+(bankTab=='prac'?prac():list())}
function filt(){const bs=MATERI.filter(x=>(!BF.m||x.m==BF.m)&&(!BF.k||x.k==BF.k));
  return`<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3"><select onchange="setBF('m',this.value)"><option value="">Semua mapel</option>${MAPEL.map(m=>`<option ${m==BF.m?'selected':''}>${m}</option>`).join('')}</select>
  <select onchange="setBF('k',this.value)"><option value="">Semua kelas</option>${[11,12].map(k=>`<option value="${k}" ${k==BF.k?'selected':''}>Kelas ${k}</option>`).join('')}</select>
  <select class="col-span-2" onchange="setBF('b',this.value)"><option value="">Semua bab</option>${bs.map(x=>`<option ${x.b==BF.b?'selected':''}>${esc(x.b)}</option>`).join('')}</select></div>`}
function form(){const x=editId?CQ.find(z=>z.id==editId):{m:MAPEL[0],k:11,b:'',q:'',o:[],a:0,e:'',t:'pg',ans:''},is=isIsi(x),o=x.o&&x.o.length?x.o:['','','','',''];
  return`<div class="card p-4 md:p-5 max-w-3xl">
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><div><label class="k" style="margin-top:0">Mapel</label>${sel('f-m',MAPEL,x.m,'onchange="refBab()"')}</div><div><label class="k" style="margin-top:0">Kelas</label>${sel('f-k',[11,12],x.k,'onchange="refBab()"')}</div><div><label class="k" style="margin-top:0">Bab</label><select id="f-b">${babOpts(x.m,x.k,x.b)}</select></div></div>
  <label class="k">Tipe Soal</label>${selV('f-t',[['pg','Pilihan Ganda (A–E)'],['isian','Isian Singkat']],is?'isian':'pg','onchange="tipeSw()"')}
  <label class="k">Soal — LaTeX sederhana: x^2, H_2O, \\frac{a}{b}, \\sqrt{x}, **tebal**</label>
  <div class="flex flex-wrap gap-1 mb-2">${'→ ⇌ Δ ° ⁺ ⁻ ² ³ · × − √ π ∫ ≤ ≥ ≈ ½'.split(' ').map(s=>`<button type="button" class="tb" onclick="ins('${s}')">${s}</button>`).join('')}<button type="button" class="tb" onclick="autoSub()">Auto subskrip kimia (H2O → H_{2}O)</button></div>
  <textarea id="f-q" rows="4" onfocus="LF=this">${esc(x.q)}</textarea>
  <div id="pgbox" class="${is?'hidden':''}">${[0,1,2,3,4].map(i=>`<label class="k">Pilihan ${L[i]}</label><input id="f-o${i}" value="${esc(o[i]||'')}" onfocus="LF=this">`).join('')}<label class="k">Jawaban Benar</label>${sel('f-a',L.split(''),L[x.a>=0?x.a:0])}</div>
  <div id="isbox" class="${is?'':'hidden'}"><label class="k">Jawaban Benar (isian)</label><input id="f-ans" value="${esc(x.ans||'')}" onfocus="LF=this" placeholder="mis. 12,5  atau  KMnO4;kalium permanganat"><div class="text-[11px] text-zinc-500 mt-1">Beberapa jawaban yang diterima dipisah titik koma (;). Angka dibandingkan sebagai nilai (koma/titik desimal dianggap sama, spasi & huruf besar diabaikan).</div></div>
  <label class="k">Pembahasan</label><textarea id="f-e" rows="3" onfocus="LF=this">${esc(x.e)}</textarea>
  <label class="k">Gambar Soal (opsional, disimpan sebagai base64)</label><input type="file" accept="image/*" onchange="readImg(this)"><div id="prev" class="mt-2">${IMG?`<img src="${IMG}" class="max-h-40 rounded"> <button class="btn mt-2" onclick="IMG=null;$('#prev').innerHTML=''">Hapus gambar</button>`:''}</div>
  <div class="mt-5 flex gap-2"><button class="btn pri" onclick="saveQ()">💾 Simpan</button><button class="btn" onclick="bankTab='list';editId=null;IMG=null;go()">Batal</button></div></div>`}
function tipeSw(){const i=$('#f-t').value=='isian';$('#pgbox').classList.toggle('hidden',i);$('#isbox').classList.toggle('hidden',!i)}
const cur=()=>LF&&document.body.contains(LF)?LF:$('#f-q');
function ins(s){const e=cur(),a=e.selectionStart||0,b=e.selectionEnd||0;e.value=e.value.slice(0,a)+s+e.value.slice(b);e.focus();e.selectionStart=e.selectionEnd=a+s.length}
function autoSub(){const e=cur();e.value=e.value.replace(/([A-Z][a-z]?|\))(\d+)/g,'$1_{$2}');e.focus()}
function newQ(){bankTab='add';editId=null;IMG=null;go()}
function editQ(id){editId=id;IMG=CQ.find(x=>x.id==id).img||null;bankTab='add';go()}
function refBab(){$('#f-b').innerHTML=babOpts($('#f-m').value,+$('#f-k').value)}
function readImg(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);IMG=c.toDataURL('image/jpeg',.82);$('#prev').innerHTML=`<img src="${IMG}" class="max-h-40 rounded">`};im.src=r.result};r.readAsDataURL(f)}
async function saveQ(){const t=$('#f-t').value,q=$('#f-q').value.trim();if(!q)return toast('Soal wajib diisi');
  const x={id:editId||'q'+Date.now(),m:$('#f-m').value,k:+$('#f-k').value,b:$('#f-b').value,q,e:$('#f-e').value.trim(),img:IMG,t};
  if(t=='isian'){const an=$('#f-ans').value.trim();if(!an)return toast('Jawaban isian wajib diisi');x.ans=an;x.o=[];x.a=-1}
  else{const o=[0,1,2,3,4].map(i=>$('#f-o'+i).value.trim());if(o.some(v=>!v))return toast('Pilihan A–E wajib diisi');x.o=o;x.a=L.indexOf($('#f-a').value)}
  const i=CQ.findIndex(z=>z.id==x.id);i<0?CQ.push(x):CQ[i]=x;bankTab='list';editId=null;IMG=null;await put('q',x.id,x);toast('Soal tersimpan');go()}
async function delQ(id){if(!confirm('Hapus soal ini?'))return;CQ=CQ.filter(x=>x.id!=id);await del('q',id);go()}
function expQ(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(CQ,null,2)],{type:'application/json'}));a.download='stpn-bank-soal.json';a.click()}
function impQ(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{try{const j=JSON.parse(r.result);if(!Array.isArray(j))throw 0;let n=0;for(const x of j){if(!x.q||!(x.t==='isian'?x.ans:Array.isArray(x.o)&&x.o.length>=2&&typeof x.a==='number'))continue;x.id=x.id||'q'+Date.now()+n;const i=CQ.findIndex(z=>z.id==x.id);i<0?CQ.push(x):CQ[i]=x;await put('q',x.id,x);n++}toast(`${n} soal diimpor`);go()}catch(err){toast('File JSON tidak valid')}};r.readAsText(f);e.target.value=''}
function list(){const l=CQ.filter(okF);return`<div class="flex flex-wrap gap-2 mb-4 items-center"><button class="btn" onclick="expQ()">⬇ Export Bank Soal</button><label class="btn cursor-pointer">⬆ Import Bank Soal<input type="file" accept=".json" class="hidden" onchange="impQ(event)"></label><span class="text-xs text-zinc-500">${l.length} dari ${CQ.length} soal custom</span></div>`+
  (l.length?l.map(x=>`<div class="card p-4 mb-3"><div class="text-xs text-zinc-500 mb-1">${esc(x.m)} · Kelas ${x.k} · ${esc(x.b)} · <span class="text-blue-400">${isIsi(x)?'Isian':'Pilihan Ganda'}</span></div><div class="break-words">${fmt(x.q)}</div>${x.img?`<img src="${x.img}" class="my-2 max-h-60 rounded">`:''}
  ${isIsi(x)?`<div class="text-green-400 text-sm mt-2">Jawaban: ${esc(x.ans)}</div>`:`<div class="grid md:grid-cols-2 gap-1 mt-2 text-sm">${x.o.map((o,i)=>`<div class="${i==x.a?'text-green-400 font-semibold':''}">${L[i]}. ${fmt(o)}</div>`).join('')}</div>`}
  <details class="mt-2 text-sm"><summary class="cursor-pointer text-blue-400">Pembahasan</summary><div class="mt-1 text-zinc-400">${fmt(x.e)||'-'}</div></details>
  <div class="mt-3 flex gap-2"><button class="btn" onclick="editQ('${x.id}')">✏️ Edit</button><button class="btn" onclick="delQ('${x.id}')">🗑 Hapus</button></div></div>`).join(''):`<div class="card p-6 text-zinc-500 text-sm">Belum ada soal custom yang cocok. Tambahkan lewat tab "Tambah Soal Baru", atau coba tab "Latihan Soal" untuk soal default otomatis.</div>`)}
function nextPR(){const cu=CQ.filter(okF);let q=null;if(cu.length&&Math.random()<.5)q=pick(cu);else for(let t=0;t<4000&&!q;t++){const x=genQ();if(okF(x))q=x}if(!q&&cu.length)q=pick(cu);PR=q?{q,a:null,done:false}:{none:1};go()}
const prPick=j=>{PR.a=j;PR.done=true;go()};function prCheck(){const v=$('#pri').value.trim();if(!v)return toast('Isi jawaban dulu');PR.a=v;PR.done=true;go()}
function prac(){if(!PR)return`<div class="card p-5"><p class="text-zinc-400 text-sm mb-3">Latihan memakai soal custom + soal default otomatis (pilihan ganda & isian) sesuai filter di atas.</p><button class="btn pri" onclick="nextPR()">Mulai Latihan</button></div>`;
  if(PR.none)return`<div class="card p-5 text-sm text-zinc-400">Belum ada soal (default maupun custom) untuk filter ini. Pilih bab lain, atau tambahkan soal sendiri di tab "Tambah Soal Baru".</div>`;
  const q=PR.q,d=PR.done,ok=d&&isOk(q,PR.a);
  return`<div class="card p-4 md:p-5"><div class="text-xs text-zinc-500 mb-2">${esc(q.m)} · Kelas ${q.k} · ${esc(q.b)} · ${isIsi(q)?'Isian':'Pilihan Ganda'}</div><div class="break-words">${fmt(q.q)}</div>${q.img?`<img src="${q.img}" class="my-2 max-h-60 rounded">`:''}
  ${isIsi(q)?`<div class="flex gap-2 mt-3"><input id="pri" ${d?'disabled':''} value="${d?esc(PR.a):''}" placeholder="Tulis jawabanmu" onkeydown="if(event.key=='Enter')prCheck()"><button class="btn pri" ${d?'disabled':''} onclick="prCheck()">Cek</button></div>`:q.o.map((o,j)=>`<button class="opt ${d?(j==q.a?'ok':j===PR.a?'bad':''):''}" ${d?'disabled':''} onclick="prPick(${j})"><b>${L[j]}.</b> ${fmt(o)}</button>`).join('')}
  ${d?`<div class="mt-3 text-sm bg-black/40 p-3 rounded-lg"><b class="${ok?'text-green-400':'text-red-400'}">${ok?'✅ Benar':'❌ Salah'}</b>${isIsi(q)?` · Kunci: <b>${esc(q.ans)}</b>`:''}<div class="mt-1 text-zinc-400">${fmt(q.e)}</div></div><button class="btn pri mt-3" onclick="nextPR()">Soal berikutnya →</button>`:''}</div>`}

/* ===== Tryout ===== */
function tryout(){if(TO)return toRun();if(RES)return resView(RES);
  return`<h1 class="text-xl md:text-2xl font-bold mb-1">Tryout UTBK</h1><p class="text-zinc-500 text-sm mb-5">Soal diacak dari Bank Soal custom (${CQ.length}) + soal default otomatis (pilihan ganda & isian).</p>
  <div class="card p-4 md:p-5 max-w-md mb-6"><label class="k" style="margin-top:0">Jumlah soal</label><select id="tn"><option value="50">50 soal · 90 menit</option><option value="75">75 soal · 135 menit</option><option value="100">100 soal · 180 menit</option></select>
  <label class="k">Sumber soal</label><select id="ts"><option value="all">Semua Soal</option><option value="mat">Hanya Matematika</option><option value="k12">Hanya Kelas 12</option><option value="custom">Hanya Soal Custom</option></select><button class="btn pri mt-4" onclick="startTO()">Mulai Tryout</button></div>
  <h3 class="font-semibold mb-2">Riwayat Tryout</h3>${HIST.length?[...HIST].reverse().map(h=>`<div class="card p-3 mb-2 flex flex-wrap justify-between items-center gap-2 text-sm"><span>${new Date(h.date).toLocaleString('id-ID')} · ${h.n} soal</span><span>${h.correct} benar · <b class="text-blue-400">${h.score}</b> <button class="btn ml-2" onclick="showRes('${h.id}')">Lihat</button></span></div>`).join(''):'<div class="text-zinc-500 text-sm">Belum ada riwayat.</div>'}`}
function startTO(){let n=+$('#tn').value,src=$('#ts').value,dur={50:90,75:135,100:180}[n];
  if(src=='custom'){if(!CQ.length)return toast('Belum ada soal custom');if(CQ.length<n){n=CQ.length;dur=Math.max(1,Math.round(n*1.8));toast(`Soal custom hanya ${n}, tryout disesuaikan`)}}
  const ok=src=='mat'?x=>x.m.startsWith('Matematika'):src=='k12'?x=>x.k==12:()=>true;let qs=shuf(CQ.filter(ok)).slice(0,n);
  if(src!='custom'){const seen=new Set(qs.map(x=>x.q));let t=0;while(qs.length<n&&t++<20000){const x=genQ();if(ok(x)&&!seen.has(x.q)){seen.add(x.q);qs.push(x)}}while(qs.length<n){let x;do{x=genQ()}while(!ok(x));qs.push(x)}}
  TO={qs:shuf(qs),ans:Array(n).fill(null),flag:Array(n).fill(false),cur:0,n,dur,end:Date.now()+dur*60000};RES=null;go('to')}
function toRun(){const i=TO.cur,q=TO.qs[i];
  return`<div class="flex flex-col lg:flex-row gap-4"><div class="flex-1 min-w-0 card p-4 md:p-5"><div class="flex justify-between gap-2 text-xs text-zinc-500 mb-3"><span>Soal ${i+1}/${TO.n} · ${esc(q.m)} · ${esc(q.b)}</span>${TO.flag[i]?'<span class="text-yellow-400 shrink-0">● Ragu-ragu</span>':''}</div>
  <div class="leading-relaxed break-words">${fmt(q.q)}</div>${q.img?`<img src="${q.img}" class="my-3 max-h-64 rounded">`:''}
  ${isIsi(q)?`<input id="isi" class="mt-3" placeholder="Tulis jawabanmu (angka / kata)" value="${esc(TO.ans[i]||'')}" oninput="setIsi(this)" onkeydown="if(event.key=='Enter')navQ(${i+1})">`:q.o.map((o,j)=>`<button class="opt ${TO.ans[i]===j?'sel':''}" onclick="TO.ans[TO.cur]=${j};go()"><b>${L[j]}.</b> ${fmt(o)}</button>`).join('')}
  <div class="flex flex-wrap gap-2 mt-5"><button class="btn" ${i?'':'disabled'} onclick="navQ(${i-1})">← Sebelumnya</button><button class="btn" onclick="TO.flag[TO.cur]=!TO.flag[TO.cur];go()">🚩 Tandai Ragu-ragu</button><button class="btn" onclick="TO.ans[TO.cur]=null;go()">Kosongkan</button><button class="btn pri" ${i<TO.n-1?'':'disabled'} onclick="navQ(${i+1})">Berikutnya →</button></div></div>
  <div class="lg:w-72 card p-4 h-fit"><div class="text-xs text-zinc-500">Sisa waktu</div><div id="totmr" class="text-3xl font-bold text-blue-400 mb-3"></div>
  <div class="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">${TO.ans.map((a,j)=>`<button class="nb ${TO.flag[j]?'f':filled(a)?'a':''} ${j==i?'cur':''}" onclick="navQ(${j})">${j+1}</button>`).join('')}</div>
  <div class="text-[11px] text-zinc-500 mt-3">Abu = belum · <span class="text-blue-400">Biru</span> = dijawab · <span class="text-yellow-400">Kuning</span> = ragu-ragu</div><button class="btn pri w-full mt-4" onclick="submitTO()">Selesai</button></div></div>`}
function setIsi(el){const v=el.value.trim();TO.ans[TO.cur]=v||null;const b=document.querySelectorAll('.nb')[TO.cur];if(b&&!TO.flag[TO.cur])b.classList.toggle('a',!!v);setAppD('to',TO,800)}
function navQ(i){if(i>=0&&i<TO.n){TO.cur=i;go()}}
async function submitTO(auto){const empty=TO.ans.filter(a=>!filled(a)).length;if(!auto&&!confirm(empty?`Masih ${empty} soal kosong. Selesaikan tryout?`:'Selesaikan tryout?'))return;
  const c=TO.qs.filter((q,i)=>isOk(q,TO.ans[i])).length,r={id:'t'+Date.now(),date:Date.now(),n:TO.n,correct:c,wrong:TO.n-c-empty,empty,score:Math.round(c/TO.n*1000)/10,dur:TO.dur,qs:TO.qs,ans:TO.ans};
  HIST.push(r);TO=null;RES=r;await put('to',r.id,r);if(auto)beep();go('to')}
function showRes(id){RES=HIST.find(h=>h.id==id);go('to')}
function resView(r){return`<div class="flex justify-between items-center mb-4"><h1 class="text-xl md:text-2xl font-bold">Hasil Tryout</h1><button class="btn" onclick="RES=null;go()">← Kembali</button></div>
  <div class="card p-5 md:p-6 mb-5"><div class="text-xs text-zinc-500">NILAI</div><div class="text-5xl md:text-6xl font-extrabold text-blue-400">${r.score}</div><div class="text-sm mt-2 text-zinc-400"><span class="text-green-400">${r.correct} benar</span> · <span class="text-red-400">${r.wrong} salah</span> · ${r.empty} kosong · dari ${r.n} soal</div></div>
  ${r.qs.map((q,i)=>{const a=r.ans[i],ok=isOk(q,a),em=!filled(a);return`<div class="card p-4 mb-3"><div class="text-xs mb-1 ${ok?'text-green-400':em?'text-zinc-500':'text-red-400'}">${i+1}. ${esc(q.m)} · ${esc(q.b)} · ${ok?'Benar':em?'Kosong':'Salah'}</div><div class="break-words">${fmt(q.q)}</div>${q.img?`<img src="${q.img}" class="my-2 max-h-52 rounded">`:''}
  ${isIsi(q)?`<div class="opt ok">Kunci: ${esc(q.ans)}</div><div class="opt ${ok?'ok':'bad'}">Jawabanmu: ${em?'—':esc(a)}</div>`:q.o.map((o,j)=>`<div class="opt ${j==q.a?'ok':j===a?'bad':''}"><b>${L[j]}.</b> ${fmt(o)}</div>`).join('')}<div class="mt-3 text-sm bg-black/40 p-3 rounded-lg break-words"><b class="text-blue-400">Pembahasan:</b> ${fmt(q.e)||'-'}</div></div>`}).join('')}`}

/* ===== Init ===== */
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.key;if(k&&OPEN[k]!==e.target.open){OPEN[k]=e.target.open;saveUI()}},true);
function loadErr(m){$('#main').innerHTML=`<div class="card p-6 max-w-md mx-auto mt-10 text-center"><div class="text-4xl mb-2">⚠️</div><h2 class="font-bold mb-1">Supabase tidak terhubung</h2><p class="text-sm text-zinc-400 mb-4">${esc(m)}<br>Periksa koneksi internet dan pastikan <code>backend/schema.sql</code> sudah dijalankan di Supabase.</p><button class="btn pri" onclick="loadApp()">Coba lagi</button></div>`}

/* ===== Auth: halaman Login / Register + guard route (hash: #/login, #/register, #/dashboard) ===== */
const BASE=()=>location.pathname+location.search;
const routeName=()=>location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];
const showShell=on=>$('#shell').classList.toggle('hidden',!on);
const AUTH_ERR={'Invalid login credentials':'Email atau password salah','Email not confirmed':'Email belum dikonfirmasi. Cek inbox/spam kamu.','User already registered':'Email ini sudah terdaftar. Silakan masuk.',
  'Signup requires a valid password':'Password tidak valid','Failed to fetch':'Tidak bisa terhubung ke Supabase. Periksa internet kamu.'};
const authErr=m=>AUTH_ERR[m]||(/rate limit|too many/i.test(m)?'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.':/at least 6/i.test(m)?'Password minimal 6 karakter':m);
const EYE_ON=`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF=`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`;
function togglePw(id,btn){const i=$(id);if(!i)return;const show=i.type==='password';i.type=show?'text':'password';btn.innerHTML=show?EYE_OFF:EYE_ON}
function showAuth(mode){const a=$('#auth');if(!mode){a.classList.add('hidden');a.classList.remove('auth-bg');a.innerHTML='';return}
  const reg=mode==='register',cfg=SUPABASE_URL.includes('YOUR-PROJECT')||SUPABASE_ANON_KEY.includes('YOUR-ANON');
  a.classList.remove('hidden');a.classList.add('auth-bg');
  a.innerHTML=`<div class="auth-card p-6 sm:p-7 w-full max-w-md view">
  <div class="flex items-center justify-between mb-6">
    <div class="flex items-center gap-3">${LOGO}<div><div class="font-extrabold tracking-widest text-lg leading-none">STPN</div><div class="text-[11px] text-zinc-500 mt-0.5">SMK to PTN · Persiapan UTBK</div></div></div>
  </div>
  <div class="auth-tabs mb-5">
    <a href="#/login" class="auth-tab ${!reg?'on':''}">Masuk</a>
    <a href="#/register" class="auth-tab ${reg?'on':''}">Daftar</a>
  </div>
  <h1 class="text-xl font-bold mb-1">${reg?'Buat Akun Baru':'Selamat Datang Kembali'}</h1>
  <p class="text-sm text-zinc-400 mb-4">${reg?'Daftar agar progres belajar, catatan, dan tryout tersimpan aman.':'Masuk untuk melanjutkan belajar dan tryout kamu.'}</p>
  <form onsubmit="authSubmit(event,'${mode}')">
    <label class="k" style="margin-top:0">Email</label>
    <input id="au-e" type="email" placeholder="nama@email.com" autocomplete="email" required autofocus>
    <label class="k">Password</label>
    <div class="pw-wrap"><input id="au-p" type="password" placeholder="Minimal 6 karakter" autocomplete="${reg?'new-password':'current-password'}" required minlength="6"><button type="button" class="pw-eye" onclick="togglePw('#au-p',this)" title="Lihat/sembunyikan password">${EYE_ON}</button></div>
    ${reg?`<label class="k">Ulangi Password</label><div class="pw-wrap"><input id="au-p2" type="password" placeholder="Ketik ulang password" autocomplete="new-password" required minlength="6"><button type="button" class="pw-eye" onclick="togglePw('#au-p2',this)" title="Lihat/sembunyikan password">${EYE_ON}</button></div>`:''}
    <div id="au-msg" class="text-sm mt-3 min-h-[1.25rem] ${cfg?'text-red-400':''}">${cfg?'SUPABASE_URL & SUPABASE_ANON_KEY di bagian atas app.js belum diisi.':''}</div>
    <button id="au-b" type="submit" class="btn pri w-full mt-2 font-semibold" ${cfg?'disabled':''}>${reg?'Daftar Sekarang':'Masuk'}</button>
  </form>
  <div class="text-xs text-zinc-500 mt-5 pt-4 border-t border-[#262626] text-center">${reg?'Sudah punya akun? <a href="#/login" class="text-blue-400 hover:underline">Masuk di sini</a>':'Belum punya akun? <a href="#/register" class="text-blue-400 hover:underline">Daftar gratis</a>'}</div></div>`}
async function authSubmit(e,mode){e.preventDefault();
  const email=$('#au-e').value.trim(),pw=$('#au-p').value,msg=$('#au-msg'),btn=$('#au-b'),label=mode==='register'?'Daftar Sekarang':'Masuk';
  const say=(t,good)=>{msg.className='text-sm mt-3 min-h-[1.25rem] '+(good?'text-green-400':'text-red-400');msg.textContent=t};
  if(mode==='register'){if(pw.length<6)return say('Password minimal 6 karakter');if(pw!==$('#au-p2').value)return say('Password tidak sama')}
  btn.disabled=true;btn.textContent='Memproses...';say('');
  try{
    if(mode==='login'){const{error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error}
    else{const o=location.protocol.startsWith('http')?{emailRedirectTo:location.origin+location.pathname}:{};
      const{data,error}=await sb.auth.signUp({email,password:pw,options:o});if(error)throw error;
      if(data.user&&data.user.identities&&!data.user.identities.length)throw new Error('User already registered');
      if(!data.session){say('Pendaftaran berhasil! Cek email kamu untuk konfirmasi, lalu masuk.',true);btn.disabled=false;btn.textContent=label;return}}
    // berhasil → onAuthStateChange memuat data & mengarahkan ke dashboard
  }catch(err){say(authErr(err.message||String(err)));btn.disabled=false;btn.textContent=label}}
function resetState(){Object.values(_ap).forEach(clearTimeout);Object.values(nt).forEach(clearTimeout);_ap={};_apv={};_np={};
  P={};CQ=[];HIST=[];SESS=[];NOTES={};TO=null;RES=null;PR=null;IMG=null;editId=null;OPEN={};BF={m:'',k:'',b:''};view='dash';bankTab='list';window._hadTO=false;
  Object.assign(T,{left:T.dur,run:false,end:0,started:false,sel:'',sig:null});closeModal();drawer(0);$('#main').innerHTML='';$('#side').innerHTML=''}
async function logout(){
  try{for(const k of Object.keys(_apv)){clearTimeout(_ap[k]);await setApp(k,_apv[k])}_apv={};for(const id of Object.keys(_np)){await put('notes',id,_np[id])}_np={}}catch(e){}   // simpan yang tertunda dulu
  await sb.auth.signOut()}                                                     // → SIGNED_OUT → kembali ke #/login
let loaded=null;                                                               // id user yang datanya sudah dimuat
function guard(){const r=routeName();
  if(!USER){showShell(false);if(r!=='login'&&r!=='register'){location.replace(BASE()+'#/login');return}showAuth(r);return}   // belum login → /login
  if(r!=='dashboard'){location.replace(BASE()+'#/dashboard');return}                                                     // sudah login → dashboard
  showAuth(null);showShell(true);if(loaded!==USER.id)loadApp()}
async function loadApp(){const me=USER;if(!me)return;loaded=me.id;side();
  let st;
  try{
    const[pr,nts,qs,to,se,ap]=await Promise.all([all('progress_materi','materi_id','materi_id'),all('notes','materi_id,content','materi_id'),
      all('custom_questions','*','created_at'),all('tryout_history','*','taken_at'),all('study_sessions','id,tanggal,detik,materi,ts','ts'),all('app_state','k,v','k')]);
    st={progress:Object.fromEntries(pr.map(r=>[r.materi_id,true])),notes:Object.fromEntries(nts.map(r=>[r.materi_id,r.content])),questions:qs.map(rowQ),
      tryouts:to.map(r=>({id:r.id,date:Number(r.taken_at),n:r.n_soal,correct:r.benar,wrong:r.salah,empty:r.kosong,score:Number(r.skor),dur:r.durasi_menit,qs:(r.detail||{}).qs||[],ans:(r.detail||{}).ans||[]})),
      sessions:se.map(r=>({id:r.id,date:r.tanggal,sec:r.detik,materi:r.materi,ts:Number(r.ts)})),appState:Object.fromEntries(ap.map(r=>[r.k,r.v]))};
  }catch(e){if(USER===me){loaded=null;loadErr(e.message)}return}
  if(USER!==me)return;                                                         // user keburu logout saat memuat
  P=st.progress;NOTES=st.notes;CQ=st.questions;HIST=st.tryouts.sort((a,b)=>a.date-b.date);SESS=st.sessions;
  const a=st.appState||{};
  if(a.timer)Object.assign(T,{left:a.timer.left,run:a.timer.run,end:a.timer.end,started:a.timer.started,sel:a.timer.sel===undefined?'':a.timer.sel});
  if(a.ui){view=a.ui.view||'dash';bankTab=a.ui.bankTab||'list';BF=a.ui.BF||BF;OPEN=a.ui.OPEN||{}}
  if(a.to){TO=a.to;window._hadTO=true}
  go();if(T.run&&tLeft()<=0)finishSession(true);if(TO&&toLeft()<=0)submitTO(true)}
async function boot(){
  addEventListener('hashchange',guard);
  if(!window._tk)window._tk=setInterval(tick,250);
  if(!sb){USER=null;guard();const m=$('#au-msg');if(m){m.className='text-sm mt-3 min-h-[1.25rem] text-red-400';m.textContent='Gagal memuat Supabase SDK. Periksa koneksi internet kamu.'}return}
  guard();
  try{
    const{data}=await Promise.race([sb.auth.getSession(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),6000))]);
    USER=data.session?data.session.user:null;
  }catch(e){USER=null}
  sb.auth.onAuthStateChange((ev,session)=>{                                    // jangan await panggilan supabase di dalam callback ini
    const u=session?session.user:null;
    if(ev==='INITIAL_SESSION')return;
    if(!u){if(USER){USER=null;loaded=null;resetState()}setTimeout(guard,0);return}
    const changed=!USER||USER.id!==u.id;USER=u;if(changed){if(loaded&&loaded!==u.id)resetState();setTimeout(guard,0)}});
  guard()}
boot();

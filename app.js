'use strict';
// JOUGURU · Jaringan Online Urusan Guru dan Tata Usaha · Cabang Dinas Pendidikan Kota Ternate
const SB_URL='https://hfalqkerxlelcukhgvnz.supabase.co',SB_KEY='sb_publishable__0g1ijrzpHAS3tvLgKtnzw_gqHPmt2J',
ADMIN_EMAIL='azfadnuraeni09+jouguru@gmail.com',sEmail=n=>`azfadnuraeni09+jg${n}@gmail.com`,BK='jouguru',MAXF=20*1024*1024,GAB='Berkas Persyaratan (PDF Gabungan)';
const S={sb:null,demo:false,peran:'',npsn:'',nama:'',sekolah:'',uid:'',set:{},sk:[],files:new Map()};
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],BL3=BLN.map(b=>b.slice(0,3));
const tgl=v=>{if(!v)return'-';const d=new Date(String(v).length==10?v+'T00:00:00':v);return isNaN(d)?esc(v):`${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const NF=v=>Number(v||0).toLocaleString('id-ID'),uid=()=>crypto.randomUUID(),isA=()=>S.peran=='admin';
const wkt=v=>{const s=(Date.now()-new Date(v))/1e3;return s<60?'baru saja':s<3600?Math.floor(s/60)+' menit lalu':s<86400?Math.floor(s/3600)+' jam yang lalu':s<2592e3?Math.floor(s/86400)+' hari yang lalu':tgl(v)};
const ukuran=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';

// ---------- ikon ----------
const IP={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',kgb:'<ellipse cx="9" cy="6" rx="6" ry="2.5"/><path d="M3 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6"/><path d="M3 10v4c0 1.4 2.7 2.5 6 2.5"/><path d="M15 13l3-3 3 3M18 10v9"/>',pangkat:'<path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/><path d="M15 6h4v4"/>',pensiun:'<circle cx="10" cy="7" r="4"/><path d="M3 21c0-4 3-7 7-7 1.4 0 2.6.3 3.7.9"/><circle cx="17.5" cy="17.5" r="3.5"/><path d="M17.5 16v1.6l1 1"/>',cuti:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M9 14l2 2 4-4"/>',mutasi:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',lapor:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',agenda:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"/>',bantu:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><path d="M12 18h.01"/>',atur:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',down:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',up:'<path d="M12 21V9M7 14l5-5 5 5"/><path d="M5 3h14"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-1.8-5.6-4.5-6.6"/>',guru:'<circle cx="12" cy="7" r="4"/><path d="M5 21c0-4 3.1-7 7-7s7 3 7 7"/>',tendik:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',sekolah:'<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-5h6v5M12 10h.01"/>',chev:'<path d="M9 6l6 6-6 6"/>',left:'<path d="M15 6l-6 6 6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<path d="M5 12l5 5L20 7"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',print:'<path d="M6 9V2h12v7"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v8H6z"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',mega:'<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/>',head:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2M16 7l3 3M18 5l2 2"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',chart:'<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',clip:'<path d="M21.4 11.1 12.2 20.3a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',wa:'<path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>',upd:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]||''}</svg>`;

// ---------- jenis usulan ----------
const PG=['II/a','II/b','II/c','II/d','III/a','III/b','III/c','III/d','IV/a','IV/b','IV/c','IV/d','IV/e','IX (PPPK)','X (PPPK)','XI (PPPK)'];
// Persyaratan berkas: [nama, wajib (true/false/fungsi), grup (fungsi), syarat tambahan (fungsi), keterangan]
// Sumber: dokumen persyaratan Cabang Dinas (KGB & Cuti PNS/PPPK, KP Guru, KP Reguler PNS Non Guru, Pensiun).
const PNS=d=>d.status_kep!='PPPK',PPPK=d=>d.status_kep=='PPPK',KG=d=>d.jenis_kp!='Reguler (PNS Non Guru)',KR=d=>d.jenis_kp=='Reguler (PNS Non Guru)',PJ=d=>/^Ya/.test(d.penyesuaian||''),UK=d=>['III/b','III/d'].includes(d.pangkat_lama),
JC=v=>d=>d.jenis_cuti==v,AP=v=>d=>d.jenis_cuti=='Cuti Karena Alasan Penting'&&String(d.alasan_penting||'').startsWith(v);
const J={
 kgb:{n:'KGB',t:'KGB (Kenaikan Gaji Berkala)',ic:'kgb',c:'#1565d8',d:'Hak ASN yang diberikan setiap 2 tahun sekali sebagai bentuk penghargaan atas pengabdian dan kinerja.',
  f:[['status_kep','Status Kepegawaian','sel',['PNS','PPPK']],['tmt_lama','TMT KGB Terakhir','date'],['gaji_lama','Gaji Pokok Lama (Rp)','number'],['tmt_baru','TMT KGB yang Diusulkan','date'],['mkg','Masa Kerja Golongan','text','mis. 12 tahun 0 bulan']],
  v:[['PNS',{status_kep:'PNS'}],['PPPK',{status_kep:'PPPK'}]],
  s:[['SK CPNS',1,PNS],['SK Kenaikan Pangkat Terakhir',1,PNS],['SK Kenaikan Gaji Berkala Terakhir',1,PNS],['SK 80%',1,PPPK],['SK 100%',1,PPPK],['SKP 2 Tahun Terakhir',1,PPPK]]},
 pangkat:{n:'Kenaikan Pangkat',t:'Kenaikan Pangkat',ic:'pangkat',c:'#16a34a',d:'Usulan kenaikan pangkat Jabatan Fungsional Guru dan kenaikan pangkat reguler PNS non guru.',
  f:[['jenis_kp','Jenis Kenaikan Pangkat','sel',['Jabatan Fungsional Guru','Reguler (PNS Non Guru)']],['penyesuaian','Penyesuaian Ijazah / Pangkat?','sel',['Tidak','Ya, penyesuaian ijazah/pangkat']],['pangkat_lama','Dari Golongan','sel',PG],['pangkat_baru','Ke Golongan','sel',PG],['tmt_baru','Periode / TMT yang Diusulkan','date']],
  v:[['Jabatan Fungsional Guru',{jenis_kp:'Jabatan Fungsional Guru'}],['Reguler (PNS Non Guru)',{jenis_kp:'Reguler (PNS Non Guru)'}]],
  s:[['Surat Pengantar dari Kepala Sekolah',1,KG],['Karpeg',1,KG],['SK CPNS',1,KG],['SK PNS',1,KG],['SK Pangkat Terakhir',1,KG],['SK Pengalihan ke Provinsi',1,KG],['NIP Baru (Konversi NIP)',1,KG],['SK Jabatan Fungsional Guru Pertama dan Terakhir',1,KG],
   ['SK Mutasi',0,KG,0,'bagi guru yang tempat tugas pada SK terakhir tidak sesuai dengan tempat tugas sekarang'],['SK Kepala Sekolah',0,KG,0,'bagi guru yang diberi tugas sebagai kepala sekolah'],
   ['Ijazah Terakhir dan Transkrip Nilai (dilegalisir)',1,KG],['SKP 2 Tahun Terakhir (minimal bernilai baik)',1,KG],['PAK Konvensional',0,KG],['PAK Integrasi',0,KG],['PAK Konversi',0,KG],
   ['Sertifikat Uji Kompetensi',UK,KG,0,'untuk naik jabatan fungsional; wajib dari III/b ke III/c dan dari III/d ke IV/a'],['Pangkalan Data UK yang Sudah Ada SK Ukom',UK,KG,0,'wajib dari III/b ke III/c dan dari III/d ke IV/a'],['Sertifikat Kegiatan (Pengembangan Diri)',0,KG],
   ['SK Pemberhentian Sementara Jabatan Fungsional',0,KG,0,'jika pernah diberhentikan sementara'],['SK Aktif Kembali Jabatan Fungsional',0,KG,0,'jika pernah diberhentikan sementara'],
   ['Surat Tugas Belajar / Izin Belajar',1,KG,PJ,'khusus penyesuaian ijazah'],['Pangkalan Data (Profil Mahasiswa) dari Dikti',1,KG,PJ,'khusus penyesuaian ijazah'],['Surat Keterangan Lulus Seleksi dari Universitas',1,KG,PJ,'khusus penyesuaian ijazah'],['Surat Keterangan Selesai Kuliah dari Universitas',1,KG,PJ,'khusus penyesuaian ijazah'],
   ['Konversi NIP',1,KR],['Karpeg',1,KR],['SK Kenaikan Pangkat Terakhir',1,KR],['SK 80%',1,KR],['SK 100%',1,KR],['SKP 2 Tahun Terakhir',1,KR],['Ijazah Terakhir dan Transkrip Nilai',1,KR],['SK Pengangkatan dalam Jabatan',1,KR],
   ['Sertifikat Ujian Dinas',1,KR,PJ,'tambahan untuk penyesuaian pangkat'],['Uraian Tugas Lama dan Baru',1,KR,PJ,'tambahan untuk penyesuaian pangkat'],['Pangkalan Data dari Dikti',1,KR,PJ,'tambahan untuk penyesuaian pangkat'],['Rincian Penggunaan Anggaran Kuliah',1,KR,PJ,'tambahan untuk penyesuaian pangkat'],['Ijazah Terakhir dan Transkrip Nilai Terlegalisir',1,KR,PJ,'tambahan untuk penyesuaian pangkat'],['Izin Belajar / Tugas Belajar',1,KR,PJ,'tambahan untuk penyesuaian pangkat']],
  cat:['Periode Februari, April, Juni: diusulkan bulan Oktober s/d November tahun sebelumnya.','Periode Agustus, Oktober, Desember: diusulkan bulan Maret s/d April tahun yang sama.','Setiap berkas dipindai (scan) dalam bentuk PDF dari berkas asli.','KP Reguler PNS Non Guru: berkas fisik tetap diserahkan 3 rangkap.','Uji kompetensi (Ukom) berlaku untuk kenaikan dari III/b ke III/c dan dari III/d ke IV/a.']},
 pensiun:{n:'Pensiun',t:'Pensiun',ic:'pensiun',c:'#f59e0b',d:'Usulan pensiun guru dan tenaga kependidikan PNS.',
  f:[['jenis_pensiun','Jenis Pensiun','sel',['Batas Usia Pensiun (BUP)','Atas Permintaan Sendiri (APS)','Janda/Duda','Uzur/Sakit']],['tmt_pensiun','TMT Pensiun','date']],
  s:[['Konversi NIP',1],['KARPEG',1],['SK CPNS (80%)',1],['SK PNS (100%)',1],['SK Pangkat Terakhir',1],['SK Gaji Berkala Terakhir',1],['SK Jabatan dan Pernyataan Pelantikan',0,0,0,'bagi yang memiliki jabatan'],['SKP 1 Tahun Terakhir',1],['Daftar Riwayat Pekerjaan',1],['Surat Tidak Pernah Dijatuhi Hukuman Disiplin Tingkat Sedang/Berat dari BKD',1],
   ['Surat Nikah (dilegalisir asli KUA setempat)',1],['Kartu Keluarga (dilegalisir asli Capil)',1],['KTP (dilegalisir asli Capil)',1],['Akte Anak (dilegalisir Capil)',0,0,0,'jika ada anak'],['Surat Keterangan Masih Aktif Kuliah',0,0,0,'bagi anak yang masih kuliah'],['Kartu Taspen',1],['NPWP',1],['Buku Rekening',1],['Pas Foto Warna 4x6',1],['Pas Foto Warna 3x4',1]],
  cat:['Berkas fisik diserahkan 2 rangkap; pas foto 4x6 dan 3x4 masing-masing 6 lembar.','Berkas disusun sesuai urutan daftar; serahkan berkas fisik dan PDF.']},
 cuti:{n:'Cuti',t:'Cuti',ic:'cuti',c:'#7c3aed',d:'Pengajuan cuti tahunan, sakit, melahirkan, alasan penting, besar, atau di luar tanggungan negara.',
  f:[['jenis_cuti','Jenis Cuti','sel',['Cuti Tahunan','Cuti Sakit','Cuti Melahirkan','Cuti Karena Alasan Penting','Cuti Besar','Cuti di Luar Tanggungan Negara']],['alasan_penting','Jenis Alasan Penting (khusus Cuti Karena Alasan Penting)','sel',['Menemani keluarga inti dirawat di rumah sakit','Pernikahan','Lainnya']],['mulai','Tanggal Mulai','date'],['selesai','Tanggal Selesai','date'],['alasan','Alasan Cuti','area']],
  s:[['Surat Permohonan Cuti dari yang Bersangkutan',1],['Surat Pengantar dari Kepala Sekolah',1],
   ['Surat Keterangan Dokter / Surat Rawat Inap / Rujukan Asli',1,0,JC('Cuti Sakit'),'khusus cuti sakit'],['Surat Keterangan Melahirkan dari Rumah Sakit',1,0,JC('Cuti Melahirkan'),'khusus cuti melahirkan'],
   ['Bukti Rawat Inap Asli Keluarga yang Sakit',1,0,AP('Menemani'),'cuti alasan penting: menemani keluarga inti di rumah sakit'],['Undangan dan Foto Pernikahan',1,0,AP('Pernikahan'),'cuti alasan penting: pernikahan'],['Bukti Pendukung Alasan Penting',1,0,AP('Lainnya'),'cuti alasan penting lainnya'],
   ['Surat Panggilan Haji dan/atau Umroh',1,0,JC('Cuti Besar'),'khusus cuti besar (haji/umroh)'],['Dokumen Pendukung Lainnya',0,0,JC('Cuti di Luar Tanggungan Negara'),'cuti di luar tanggungan negara']],
  cat:['Cuti sakit diajukan setelah pegawai keluar dari rumah sakit.','Cuti tahunan diajukan paling lambat 7 hari sebelum tanggal mulai cuti.']},
 mutasi:{n:'Mutasi',t:'Mutasi',ic:'mutasi',c:'#0e4fb5',d:'Usulan perpindahan tugas guru atau tenaga kependidikan antarsekolah.',
  f:[['tujuan','Sekolah/Instansi Tujuan','text'],['alasan','Alasan Mutasi','area']],
  s:[['Surat Permohonan Mutasi',1],['Rekomendasi Kepala Sekolah Asal',1],['Surat Persetujuan Sekolah Tujuan (Lolos Butuh)',1],['SK Pangkat Terakhir',1],['SKP Terakhir',1]]}
};
// daftar berkas untuk satu usulan (umum=true: semua kemungkinan, untuk halaman bantuan)
const SY=(k,d={},umum)=>J[k].s.filter(x=>(!x[2]||x[2](d))&&(umum||!x[3]||x[3](d))).map(x=>({n:x[0],w:typeof x[1]=='function'?(umum?'k':!!x[1](d)):!!x[1],ket:x[4]||''}));
const syaratHTML=k=>{const j=J[k],L=d=>`<ol style="margin:4px 0 10px;padding-left:22px">${SY(k,d,true).map(s=>`<li>${esc(s.n)}${s.w===true?' <span class=req>*</span>':''}${s.ket?` <span class=muted>(${esc(s.ket)})</span>`:s.w===false?' <span class=muted>(jika ada)</span>':''}</li>`).join('')}</ol>`;
 return(j.v?j.v.map(([l,d])=>`<p style="margin-top:6px"><b>${esc(l)}</b></p>${L(d)}`).join(''):L({}))+(j.cat?`<div class=note style="margin-top:4px"><ul style="margin:0;padding-left:18px">${j.cat.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:'')};
const JN=Object.fromEntries(Object.entries(J).map(([k,v])=>[v.n,k])),JK=Object.keys(J);
const ST=['Draf','Diajukan','Diverifikasi','Perlu Perbaikan','Diproses','SK Terbit','Ditolak'],SC={'Draf':'#94a3b8','Diajukan':'#1565d8','Diverifikasi':'#4f46e5','Perlu Perbaikan':'#f59e0b','Diproses':'#7c3aed','SK Terbit':'#16a34a','Ditolak':'#e11d48'};
const bd=s=>`<span class=bd style="background:${SC[s]||'#64748b'}">${esc(s)}</span>`,aktif=u=>!['Draf','SK Terbit','Ditolak'].includes(u.status);

// ---------- umum ----------
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;$('#toasts').append(t);setTimeout(()=>t.remove(),4200)};
let lastFocus=null;
const modal=(h,w)=>{lastFocus=document.activeElement;$('#mb').style.maxWidth=w||'';$('#mb').innerHTML=h;$('#mw').classList.add('on');setTimeout(()=>($('#mb [autofocus]')||$('#mb input,#mb select,#mb textarea,#mb button'))?.focus(),30)};
const close_=()=>{$('#mw').classList.remove('on');$('#mb').innerHTML='';lastFocus?.focus?.()};window.close_=close_;
const mh=t=>`<div class=mh><h3>${t}</h3><button class=x onclick="close_()" aria-label="Tutup">${ic('x')}</button></div>`;
const ask=(msg,ya='Ya, lanjutkan',kls='danger')=>new Promise(r=>{modal(`${mh('Konfirmasi')}<p>${msg}</p><div class=mf><button class=ghost id=an>Batal</button><button class="${kls}" id=ay>${ya}</button></div>`,'460px');$('#an').onclick=()=>{close_();r(false)};$('#ay').onclick=()=>{close_();r(true)}});
const dl=(nama,isi,tipe='text/csv')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+isi],{type:tipe}));a.download=nama;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2e3)};
const csv=(rows,cols)=>[cols.map(c=>c[1]).join(';'),...rows.map(r=>cols.map(c=>`"${String(typeof c[0]=='function'?c[0](r):r[c[0]]??'').replace(/"/g,'""')}"`).join(';'))].join('\n');
const parseCSV=t=>{t=t.replace(/^﻿/,'');const sep=(t.split('\n')[0].match(/;/g)||[]).length>=(t.split('\n')[0].match(/,/g)||[]).length?';':',',R=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'&&t[i+1]=='"'){f+='"';i++}else if(c=='"')q=false;else f+=c}else if(c=='"')q=true;else if(c==sep){row.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;row.push(f);f='';if(row.some(x=>x.trim()))R.push(row);row=[]}else f+=c}row.push(f);if(row.some(x=>x.trim()))R.push(row);return R};

// ---------- data (Supabase atau mode demo) ----------
const LD=t=>JSON.parse(localStorage['jgd_'+t]||'[]'),SV=(t,a)=>localStorage['jgd_'+t]=JSON.stringify(a);
const SEKT=['jg_pegawai','jg_usulan','jg_berkas','jg_riwayat'];
const db={
 async list(t,ord='created_at',asc=false){if(S.sb){const{data,error}=await S.sb.from(t).select('*').order(ord,{ascending:asc});if(error)throw error;return data}
  let a=LD(t);if(SEKT.includes(t)&&!isA())a=a.filter(x=>x.npsn==S.npsn);return a.sort((x,y)=>(String(x[ord]??'')>String(y[ord]??'')?1:-1)*(asc?1:-1))},
 async get(t,id){if(S.sb){const{data,error}=await S.sb.from(t).select('*').eq('id',id).maybeSingle();if(error)throw error;return data}return(await db.list(t)).find(x=>x.id==id)||null},
 async save(t,r,key='id'){if(S.sb){if(r[key]!=null){const{data,error}=await S.sb.from(t).update(r).eq(key,r[key]).select();if(error)throw new Error(pesan(error));if(data.length)return data[0]}
  const{data,error}=await S.sb.from(t).insert(r).select().single();if(error)throw new Error(pesan(error));return data}
  const a=LD(t),now=new Date().toISOString();if(key=='id'&&!r.id)r={id:uid(),created_at:now,...r};const i=a.findIndex(x=>x[key]==r[key]);if(t=='jg_usulan')guardDemo(r,i>=0?a[i]:null);
  const v=i>=0?{...a[i],...r,updated_at:now}:{created_at:now,updated_at:now,...r};if(t=='jg_usulan'&&v.status=='Diajukan'&&(!a[i]||a[i].status!='Diajukan'))v.diajukan_at=now;i>=0?a[i]=v:a.push(v);SV(t,a);return v},
 async del(t,id,key='id'){if(S.sb){const{error}=await S.sb.from(t).delete().eq(key,id);if(error)throw new Error(pesan(error));return}SV(t,LD(t).filter(x=>x[key]!=id))}
};
const guardDemo=(r,o)=>{if(isA())return;if(o&&!['Draf','Perlu Perbaikan'].includes(o.status))throw new Error('Usulan sedang diproses dan tidak bisa diubah sekolah.');if(!['Draf','Diajukan'].includes(r.status||'Draf'))throw new Error('Sekolah hanya bisa menyimpan draf atau mengajukan.')};
const pesan=e=>{const m=e?.message||String(e);return/row-level security|permission denied/i.test(m)?'Akses ditolak untuk data ini.':/duplicate key/i.test(m)?'Data dengan kunci yang sama sudah ada.':/violates foreign key/i.test(m)?'Data masih dipakai di bagian lain.':m.replace(/^.*?ERROR:\s*/,'')};
const fileOk=(f,pdf)=>{if(!f)return'Pilih berkas dulu.';if(f.size>MAXF)return'Ukuran berkas maksimal 20 MB. Kompres PDF dulu bila terlalu besar.';if(pdf&&!/\.pdf$/i.test(f.name))return'Berkas persyaratan harus satu file PDF gabungan.';if(!/\.(pdf|jpe?g|png)$/i.test(f.name))return'Format berkas harus PDF, JPG, atau PNG.';return''};
const aman=n=>n.normalize('NFKD').replace(/[^\w.\-]+/g,'_').slice(-80);
const stor={
 async up(path,f){if(S.sb){const{error}=await S.sb.storage.from(BK).upload(path,f,{upsert:true,contentType:f.type||undefined});if(error)throw new Error(/mime|type/i.test(error.message)?'Format berkas harus PDF, JPG, atau PNG.':/size|large/i.test(error.message)?'Ukuran berkas maksimal 20 MB.':pesan(error))}else S.files.set(path,URL.createObjectURL(f))},
 async open(path,nama){if(!path)return toast('Berkas belum tersedia.');if(S.sb){const{data,error}=await S.sb.storage.from(BK).createSignedUrl(path,300,{download:nama||true});if(error)return toast('Berkas tidak bisa dibuka: '+pesan(error));location.href=data.signedUrl;return}
  const u=S.files.get(path);if(u){const a=document.createElement('a');a.href=u;a.download=nama||'berkas';a.click()}else toast('Mode demo: berkas contoh tidak bisa diunduh. Unggah berkas baru untuk mencoba.')},
 async view(path){if(S.sb){const{data,error}=await S.sb.storage.from(BK).createSignedUrl(path,300);if(error)return toast(pesan(error));window.open(data.signedUrl,'_blank','noopener')}else{const u=S.files.get(path);u?window.open(u,'_blank'):toast('Mode demo: berkas contoh tidak bisa dibuka.')}},
 async rm(path){if(!path)return;if(S.sb)await S.sb.storage.from(BK).remove([path]);else S.files.delete(path)}
};
const CD='00000000',CDN='Cabang Dinas Pendidikan Kota Ternate',JP=['Guru','Tendik','Staf Cabang Dinas'];
const sekNama=n=>n==CD?CDN:(S.sk.find(x=>x.npsn==n)||{}).nama||n||'-';
// daftar sekolah (S.sk) tanpa unit Cabang Dinas
async function muatSK(){const a=await db.list('jg_sekolah','nama',true).catch(()=>[]);S.sk=a.filter(x=>x.npsn!=CD&&x.tipe!='cabdin')}
const unitOpt=(v,kosong)=>`${kosong?`<option value="">${kosong}</option>`:''}<option value="${CD}" ${v==CD?'selected':''}>${CDN}</option><optgroup label="Sekolah">${S.sk.map(s=>`<option value="${s.npsn}" ${v==s.npsn?'selected':''}>${esc(s.nama)}</option>`).join('')}</optgroup>`;
const riwayat=(u,status,catatan)=>db.save('jg_riwayat',{usulan_id:u.id,npsn:u.npsn,status,catatan:catatan||null,oleh:S.nama}).catch(()=>{});

// ---------- login ----------
function initLogin(){
 const rf=()=>{const s=$('input[name=pr]:checked').value=='sekolah';$('#npw').hidden=!s;$('#pw').placeholder=s?'Kata sandi sekolah':'Kata sandi Admin JOUGURU'};
 $('#peran').onchange=rf;rf();
 $('#lf').onsubmit=async e=>{e.preventDefault();const pr=$('input[name=pr]:checked').value,np=$('#np').value.trim(),pw=$('#pw').value,b=$('#bm');$('#lerr').textContent='';
  if(pw=='1234')return masukDemo(pr);
  if(pr=='sekolah'&&!/^\d{8}$/.test(np)){$('#lerr').textContent='Masukkan NPSN sekolah (8 angka).';return $('#np').focus()}
  if(!pw){$('#lerr').textContent='Masukkan kata sandi.';return $('#pw').focus()}
  if(!S.sb){$('#lerr').textContent='Server belum dapat dihubungi. Periksa koneksi internet lalu muat ulang halaman.';return}
  b.disabled=true;b.textContent='Memeriksa…';
  try{const{data,error}=await S.sb.auth.signInWithPassword({email:pr=='admin'?ADMIN_EMAIL:sEmail(np),password:pw});
   if(error)throw new Error(/Invalid login/i.test(error.message)?(pr=='admin'?'Kata sandi salah.':'NPSN atau kata sandi salah.'):error.message);
   if(!await sesi(data.user)){await S.sb.auth.signOut();throw new Error('Akun ini belum terdaftar di JOUGURU. Hubungi Admin JOUGURU.')}
   if(S.peran!=pr){await S.sb.auth.signOut();throw new Error('Peran yang dipilih tidak sesuai dengan akun ini.')}
   $('#pw').value='';mulai()}catch(x){$('#lerr').textContent=x.message}finally{b.disabled=false;b.textContent='Masuk'}};
}
async function sesi(user){const{data:a}=await S.sb.from('jg_akun').select('*').eq('id',user.id).maybeSingle();if(!a)return false;S.uid=user.id;S.peran=a.peran;S.npsn=a.npsn||'';S.nama=a.nama||(a.peran=='admin'?'Admin JOUGURU':'Admin Sekolah');S.demo=false;return true}
function masukDemo(pr){S.sb=null;S.demo=true;S.peran=pr;seed();S.npsn=pr=='sekolah'?'60200723':'';S.uid='demo-'+pr;S.nama=pr=='admin'?'Eny Soamole (Demo)':'Admin SMA NEGERI 1 KOTA TERNATE (Demo)';mulai()}
async function keluar(){if(!await ask('Keluar dari JOUGURU?','Keluar','danger'))return;if(S.sb&&!S.demo)await S.sb.auth.signOut();if(S.demo&&window.supabase)S.sb=window.supabase.createClient(SB_URL,SB_KEY);Object.assign(S,{peran:'',npsn:'',nama:'',uid:'',demo:false});$('#app').classList.remove('on');$('#login').style.display='';$('.dm')?.remove();location.hash=''}

// ---------- kerangka ----------
const NAV=[['home','Dashboard','home'],['kgb','KGB<br><small>(Kenaikan Gaji Berkala)</small>','kgb'],['pangkat','Kenaikan Pangkat','pangkat'],['pensiun','Pensiun','pensiun'],['cuti','Cuti','cuti'],['pelaporan','Pelaporan','lapor'],['mutasi','Mutasi','mutasi'],['pegawai','Data Pegawai','users'],['agenda','Agenda dan Kalender','agenda'],['bantuan','Pusat Bantuan','bantu'],['pengaturan','Pengaturan','atur'],['download','Download','down'],['notifikasi','Notifikasi','bell']];
const TT={home:'Dashboard',pelaporan:'Pelaporan',pegawai:'Data Pegawai',agenda:'Agenda dan Kalender',bantuan:'Pusat Bantuan',pengaturan:'Pengaturan',download:'Download SK',notifikasi:'Notifikasi',informasi:'Informasi Terbaru',usulan:'Detail Usulan'};
async function mulai(){
 $('#login').style.display='none';$('#app').classList.add('on');$('#yr').textContent=new Date().getFullYear();
 if(S.demo&&!$('.dm'))document.body.insertAdjacentHTML('beforeend','<div class=dm>Mode demo · data contoh di perangkat ini</div>');
 await muatSK();
 try{(await db.list('jg_pengaturan','kunci',true)).forEach(x=>S.set[x.kunci]=x.nilai)}catch(e){}
 S.sekolah=isA()?'':sekNama(S.npsn);
 $('#chip').innerHTML=`<span class=av>${ic('user')}</span><span class=cn><b>${esc(isA()?S.nama:S.sekolah)}</b><small>${isA()?'Admin JOUGURU':'Admin Sekolah · NPSN '+esc(S.npsn)}</small></span>`;
 $('#bell').innerHTML=ic('bell')+'<em hidden></em>';$('#burger').innerHTML=ic('menu');
 $('#fh').innerHTML=ic('head')+'<a href="#bantuan" style="color:#fff;text-decoration:none">Pusat Bantuan</a>';$('#ft').innerHTML=ic('phone')+esc(S.set.telepon||'(0921) 312345');
 if(!location.hash||location.hash=='#')location.hash='home';else route();
}
function drawNav(k,nb){S.nb=nb;const k0=String(k||'').split('/')[0];$('#nav').innerHTML=NAV.map(([key,l,i])=>`<a href="#${key}" class="${k0==key?'on':''}" data-k="${key}" ${k0==key?'aria-current=page':''}>${ic(i)}<span>${l}</span>${nb[key]?`<span class=nb>${nb[key]}</span>`:''}${ic('chev','ch')}</a>`).join('')+`<a href="#" id=out>${ic('out')}<span>Keluar</span></a>`;
 $('#out').onclick=e=>{e.preventDefault();keluar()};$$('#nav a[href^="#"]:not(#out)').forEach(a=>a.onclick=()=>{if(!a.dataset.k||!J[a.dataset.k])document.body.classList.remove('nav')});$$('#nav .sub a').forEach(a=>a.onclick=()=>document.body.classList.remove('nav'))}
// hitungan: notifikasi belum dibaca & usulan yang perlu perhatian
async function hitung(){const us=await db.list('jg_usulan').catch(()=>[]),nb={};JK.forEach(k=>{const n=us.filter(u=>u.jenis==J[k].n&&(isA()?['Diajukan','Diverifikasi','Diproses'].includes(u.status):u.status=='Perlu Perbaikan')).length;if(n)nb[k]=n});
 const nt=await notifs().catch(()=>[]),seen=localStorage['jg_seen_'+S.uid]||'',un=nt.filter(x=>x.w>seen).length;if(un)nb.notifikasi=un>9?'9+':un;return{nb,us,nt,un}}
async function notifs(){const[rw,pn,us]=await Promise.all([db.list('jg_riwayat'),db.list('jg_pengumuman'),db.list('jg_usulan')]),um=Object.fromEntries(us.map(u=>[u.id,u])),out=[];
 rw.forEach(r=>{const u=um[r.usulan_id];if(!u)return;if(isA()?r.status=='Diajukan':['Diverifikasi','Perlu Perbaikan','Diproses','SK Terbit','Ditolak'].includes(r.status))out.push({w:r.created_at,t:isA()?`Usulan ${u.jenis} baru: ${u.nama} (${sekNama(u.npsn)})`:`${u.jenis} ${u.nama}: ${r.status}`,s:r.catatan||'',c:SC[r.status]||'#1565d8',i:J[JN[u.jenis]]?.ic||'file',go:'#usulan/'+u.id})});
 pn.forEach(p=>out.push({w:p.created_at,t:'Pengumuman: '+p.judul,s:p.kategori||'',c:'#e11d48',i:'mega',go:'#informasi'}));
 return out.sort((a,b)=>a.w<b.w?1:-1)}
let charts=[];
async function route(){
 if(!S.peran){$('#app').classList.remove('on');$('#login').style.display='';return}
 charts.forEach(c=>c.destroy());charts=[];
 const[k,arg]=decodeURIComponent(location.hash.slice(1)||'home').split('/');
 const{nb}=await hitung().catch(()=>({nb:{}}));const bn=$('#bell em');if(bn){bn.hidden=!nb.notifikasi;bn.textContent=nb.notifikasi||''}
 drawNav(k,nb);
 document.title=(J[k]?J[k].t:TT[k]||'Dashboard')+' · JOUGURU';
 $('#main').innerHTML='<div class="card empty" style="margin-top:18px">Memuat…</div>';
 const V={home:viewHome,pelaporan:viewLapor,pegawai:viewPegawai,agenda:viewAgenda,bantuan:viewBantuan,pengaturan:viewAtur,download:viewDownload,notifikasi:viewNotif,informasi:viewInfo,usulan:viewUsulan};
 try{if(J[k])await viewJenis(k,arg);else await(V[k]||viewHome)(arg)}catch(e){console.error(e);$('#main').innerHTML=`<div class="card empty" style="margin-top:18px">Halaman gagal dimuat: ${esc(pesan(e))}<br><br><button onclick="route()">${ic('upd')}Coba lagi</button></div>`}
 if(k!='home')$('#main').focus({preventScroll:true});
}
window.route=route;addEventListener('hashchange',route);

// ---------- Dashboard ----------
async function viewHome(){
 const[pg,us,pn,ag]=await Promise.all(['jg_pegawai','jg_usulan','jg_pengumuman','jg_agenda'].map(t=>db.list(t).catch(()=>[]))),{nt}=await hitung();
 const n=(a,f)=>a.filter(f).length,gr=pg.filter(x=>x.jenis=='Guru'),td=pg.filter(x=>x.jenis=='Tendik'),js=j=>n(S.sk,x=>x.jenjang==j);
 const K=[['Total Pegawai',pg.length,`PNS : ${NF(n(pg,x=>x.status=='PNS'))} | PPPK : ${NF(n(pg,x=>x.status=='PPPK'))}${isA()?` | Staf Cabdin : ${NF(n(pg,x=>x.jenis=='Staf Cabang Dinas'))}`:''}`,'users','#1565d8','pegawai'],['Guru',gr.length,`PNS : ${NF(n(gr,x=>x.status=='PNS'))} | PPPK : ${NF(n(gr,x=>x.status=='PPPK'))}`,'guru','#16a34a','pegawai'],['Tendik',td.length,`PNS : ${NF(n(td,x=>x.status=='PNS'))} | PPPK : ${NF(n(td,x=>x.status=='PPPK'))}`,'tendik','#7c3aed','pegawai'],
  isA()?['Satuan Pendidikan',S.sk.length,`SMA : ${js('SMA')} | SMK : ${js('SMK')} | SLB : ${js('SLB')}`,'sekolah','#f59e0b','pengaturan/sekolah']:['Usulan Aktif',n(us,aktif),`SK Terbit : ${n(us,x=>x.status=='SK Terbit')} | Perbaikan : ${n(us,x=>x.status=='Perlu Perbaikan')}`,'lapor','#f59e0b','pelaporan']];
 const QA=[['kgb','KGB<br>(Kenaikan Gaji Berkala)','kgb','#1565d8'],['pangkat','Kenaikan Pangkat','pangkat','#16a34a'],['pensiun','Pensiun','pensiun','#f97316'],['cuti','Cuti','cuti','#7c3aed'],['pelaporan','Pelaporan','lapor','#0ea5b7'],['mutasi','Mutasi','mutasi','#1d4ed8'],['agenda','Agenda &amp; Kalender','agenda','#16a34a'],['bantuan','Pusat Bantuan','bantu','#ec4899']];
 const qn=k=>J[k]?n(us,u=>u.jenis==J[k].n&&(isA()?['Diajukan','Diverifikasi','Diproses'].includes(u.status):aktif(u))):0;
 const td0=ymd(new Date()),agn=ag.filter(a=>a.tanggal>=td0).sort((a,b)=>a.tanggal<b.tanggal?-1:1).slice(0,3),inf=[...pn].sort((a,b)=>(b.tanggal||'')>(a.tanggal||'')?1:-1).slice(0,3);
 $('#main').innerHTML=`<div class=dash><div>
<figure class=bnr><img src="img/banner.webp" width=1672 height=941 alt="JOUGURU – Ternate Cerdas, Guru Sejahtera, Maluku Utara Bangkit. Cabang Dinas Pendidikan Kota Ternate, Dinas Pendidikan dan Kebudayaan Provinsi Maluku Utara"></figure>
 <div class=kpis>${K.map(([l,v,s,i,c,go])=>`<a class=kp href="#${go}" style="text-decoration:none;color:inherit"><span class=ki style="background:${c};color:${c}"><span style="color:#fff">${ic(i)}</span></span><span><b>${l}</b><strong>${NF(v)}</strong><small>${s}</small></span></a>`).join('')}</div>
 <section class=kgb aria-label="KGB"><span class=ring>${ic('kgb')}</span><div><h2>KGB</h2><h3>(Kenaikan Gaji Berkala)</h3><p>${esc(J.kgb.d)}</p><button class=go id=gokgb>${isA()?'Lihat Usulan KGB':'Ajukan KGB Sekarang'} ${ic('chev')}</button></div><ul><li>${ic('check')}Persyaratan Lengkap</li><li>${ic('check')}Proses Mudah &amp; Transparan</li><li>${ic('check')}Pantau Status Pengajuan</li></ul></section>
 <section class="card qa"><div class=ch><h3><span style="color:#f59e0b">⚡</span>Quick Akses</h3></div><div class=qgrid>${QA.map(([k,l,i,c])=>{const q=qn(k);return`<button class=qt style="background:${c}" data-go="${k}">${q?`<em>${q}</em>`:''}${ic(i)}<span>${l}</span></button>`}).join('')}</div></section>
 <div class=g2><section class=card><div class=ch><h3>${ic('chart')}Grafik Layanan</h3><select id=gp aria-label="Periode grafik" style="width:auto;min-height:36px"><option value=6>6 Bulan Terakhir</option><option value=12>12 Bulan Terakhir</option></select></div><div class=chw><canvas id=gl aria-label="Grafik jumlah usulan per bulan"></canvas></div></section>
 <section class=card><div class=ch><h3>${ic('agenda')}Kalender</h3><a href="#agenda">Lihat Semua ${ic('chev')}</a></div><div id=cal></div></section></div>
 <section class=card style="margin-top:16px"><div class=ch><h3>${ic('mega')}Informasi Terbaru</h3><a href="#informasi">Lihat Semua ${ic('chev')}</a></div>${inf.map(p=>`<div class=li data-href="#informasi"><span class=lx style="background:#e11d48">${ic('file')}</span><span class=lt><b>${esc(p.judul)}</b><small>${tgl(p.tanggal)}${p.kategori?' | '+esc(p.kategori):''}</small></span>${ic('chev')}</div>`).join('')||'<p class=muted>Belum ada informasi.</p>'}</section>
 </div><div class=rc>
 <section class=card><div class=ch><h3>${ic('bell')}Notifikasi</h3><a href="#notifikasi">Lihat Semua ${ic('chev')}</a></div>${nt.slice(0,5).map(x=>`<div class=li data-href="${x.go}"><span class=lx style="background:${x.c}">${ic(x.i)}</span><span class=lt><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><span class=wk>${wkt(x.w)}</span></div>`).join('')||'<p class=muted>Belum ada notifikasi.</p>'}</section>
 <section class=card><div class=ch><h3>${ic('agenda')}Agenda Mendatang</h3><a href="#agenda">Lihat Semua ${ic('chev')}</a></div>${agn.map(agItem).join('')||'<p class=muted>Belum ada agenda mendatang.</p>'}</section>
 ${isA()?'':`<section class=card><div class=ch><h3>${ic('sekolah')}Sekolah Anda</h3></div><p><b>${esc(S.sekolah)}</b></p><p class=muted>NPSN ${esc(S.npsn)}</p><p style="margin-top:8px">${n(us,aktif)} usulan sedang berjalan · ${n(us,x=>x.status=='SK Terbit')} SK terbit</p></section>`}
 </div></div>`;
 $('#gokgb').onclick=()=>location.hash='kgb/baru';
 $$('[data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);$$('[data-href]').forEach(b=>b.onclick=()=>location.hash=b.dataset.href);
 calW($('#cal'),ag);
 const gp=()=>grafik(us,+$('#gp').value);$('#gp').onchange=gp;gp();
}
const agItem=a=>{const d=new Date(a.tanggal+'T00:00:00');return`<div class=agi><span class=dt><b>${d.getDate()}</b><small>${BL3[d.getMonth()]}</small></span><span class=tx><b>${esc(a.judul)}</b><small>${esc([a.waktu,a.lokasi].filter(Boolean).join(' | '))}</small></span></div>`};
function grafik(us,m){charts.forEach(c=>c.destroy());charts=[];if(!window.Chart||!$('#gl'))return;const now=new Date(),B=[];for(let i=m-1;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);B.push([d.getFullYear(),d.getMonth()])}
 const tgl0=u=>new Date(u.diajukan_at||u.created_at),L=[['KGB','#1565d8'],['Kenaikan Pangkat','#16a34a'],['Cuti','#f59e0b'],['Mutasi','#7c3aed'],['Pensiun','#ec4899']];
 charts.push(new Chart($('#gl'),{type:'line',data:{labels:B.map(([y,mo])=>BL3[mo]),datasets:L.map(([j,c])=>({label:j=='Kenaikan Pangkat'?'Pangkat':j,data:B.map(([y,mo])=>us.filter(u=>u.jenis==j&&u.status!='Draf'&&tgl0(u).getFullYear()==y&&tgl0(u).getMonth()==mo).length),borderColor:c,backgroundColor:c,tension:.35,pointRadius:4}))},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{usePointStyle:true,boxWidth:8}}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}}))}
function calW(el,ag,on){let d=new Date();d.setDate(1);const dr=()=>{const y=d.getFullYear(),m=d.getMonth(),f=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),pd=new Date(y,m,0).getDate(),td=ymd(new Date()),set=new Set(ag.map(a=>a.tanggal));let c=[];
 for(let i=0;i<42;i++){const n=i-f+1;if(n<1)c.push(`<td class=o><span>${pd+n}</span></td>`);else if(n>dim)c.push(`<td class=o><span>${n-dim}</span></td>`);else{const ds=ymd(new Date(y,m,n));c.push(`<td class="${ds==td?'td':''} ${set.has(ds)?'ag':''}" data-d="${ds}" ${set.has(ds)?`title="${esc(ag.filter(a=>a.tanggal==ds).map(a=>a.judul).join(', '))}"`:''}><span>${n}</span></td>`)}if(i>=34&&n>=dim)break}
 const rows=[];for(let i=0;i<c.length;i+=7)rows.push('<tr>'+c.slice(i,i+7).join('')+'</tr>');
 el.innerHTML=`<div class=calh><button class=cp aria-label="Bulan sebelumnya">${ic('left')}</button><b>${BLN[m]} ${y}</b><button class=cn aria-label="Bulan berikutnya">${ic('chev')}</button></div><table class=cal><thead><tr>${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
 $('.cp',el).onclick=()=>{d.setMonth(d.getMonth()-1);dr()};$('.cn',el).onclick=()=>{d.setMonth(d.getMonth()+1);dr()};if(on)$$('td[data-d]',el).forEach(t=>t.onclick=()=>on(t.dataset.d))};dr()}

// ---------- halaman per jenis usulan: satu daftar + satu formulir lengkap ----------
const REQ={kgb:['status_kep','tmt_baru'],pangkat:['jenis_kp','pangkat_lama','pangkat_baru'],pensiun:['jenis_pensiun','tmt_pensiun'],cuti:['jenis_cuti','mulai','selesai'],mutasi:['tujuan']};
const kurangData=(k,d={})=>[...REQ[k].filter(f=>!d[f]),...(k=='cuti'&&d.jenis_cuti=='Cuti Karena Alasan Penting'&&!d.alasan_penting?['alasan_penting']:[])].map(f=>(J[k].f.find(x=>x[0]==f)||[f,f])[1]);
const gabOf=(bk,id)=>bk.filter(b=>b.usulan_id==id&&b.syarat==GAB).sort((a,b)=>a.created_at<b.created_at?1:-1)[0];
const bisaUbah=u=>isA()?u.status=='Draf':['Draf','Perlu Perbaikan'].includes(u.status);
const cutiDekat=(k,d)=>k=='cuti'&&d.jenis_cuti=='Cuti Tahunan'&&d.mulai&&(new Date(d.mulai+'T00:00:00')-new Date(ymd(new Date())+'T00:00:00'))/864e5<7;
const cekAju=(u,bk)=>{const k=JN[u.jenis],d=u.detail||{},kd=kurangData(k,d);return kd.length?'Lengkapi data usulan: '+kd.join(', ')+'.':!gabOf(bk,u.id)?'Unggah dulu PDF gabungan berkas persyaratan.':cutiDekat(k,d)?'Cuti tahunan diajukan paling lambat 7 hari sebelum tanggal mulai cuti.':''};
const isiPDF=(k,d)=>`<ol class=isi>${SY(k,d).map(s=>`<li>${esc(s.n)}${s.w?' <span class=req>*</span>':` <span class=muted>(${esc(s.ket||'jika ada')})</span>`}</li>`).join('')}</ol>`;
async function unggahGab(u,f,bk){const er=fileOk(f,true);if(er)throw new Error(er);const old=bk.filter(b=>b.usulan_id==u.id&&b.syarat==GAB),p=`berkas/${u.npsn}/${u.id}/${Date.now()}-${aman(f.name)}`;
 await stor.up(p,f);await db.save('jg_berkas',{usulan_id:u.id,npsn:u.npsn,syarat:GAB,nama_file:f.name,path:p,ukuran:f.size});
 for(const o of old){await db.del('jg_berkas',o.id).catch(()=>{});await stor.rm(o.path).catch(()=>{})}}
async function ajukan(u,bk){const er=cekAju(u,bk);if(er)return toast(er);const g=gabOf(bk,u.id);
 modal(`${mh('Ajukan Usulan '+esc(u.jenis))}<p>Usulan atas nama <b>${esc(u.nama)}</b> akan dikirim ke Cabang Dinas beserta berkas <b>${esc(g.nama_file)}</b> (${ukuran(g.ukuran||0)}).</p>
 <label class=cek><input type=checkbox id=okc>Saya sudah memastikan PDF berisi semua berkas wajib sesuai urutan persyaratan.</label>
 <div class=mf><button class=ghost onclick="close_()">Batal</button><button class=ok id=okb disabled>${ic('send')}${u.status=='Perlu Perbaikan'?'Ajukan Ulang':'Ajukan'}</button></div>`,'540px');
 $('#okc').onchange=e=>$('#okb').disabled=!e.target.checked;
 $('#okb').onclick=async()=>{$('#okb').disabled=true;try{const r=await db.save('jg_usulan',{id:u.id,status:'Diajukan'});await riwayat(r,'Diajukan',u.status=='Perlu Perbaikan'?'Diajukan ulang setelah perbaikan':'Usulan diajukan ke Cabang Dinas');close_();toast('Usulan berhasil diajukan.');route()}catch(x){toast(x.message);$('#okb').disabled=false}}}
const GR=[['','Semua',()=>true],['Draf','Draf',u=>u.status=='Draf'],['Perlu Perbaikan','Perlu Perbaikan',u=>u.status=='Perlu Perbaikan'],['proses','Diproses',u=>['Diajukan','Diverifikasi','Diproses'].includes(u.status)],['SK Terbit','SK Terbit',u=>u.status=='SK Terbit'],['Ditolak','Ditolak',u=>u.status=='Ditolak']];
// tombol aksi utama setiap baris
const aksiBaris=(u,bk)=>{if(u.status=='SK Terbit')return`<button class="ok sm" data-a=sk data-id="${u.id}">${ic('down')}Download SK</button>`;
 if(bisaUbah(u)){const e=cekAju(u,bk);return e?`<button class="warn sm" data-a=edit data-id="${u.id}">${ic('edit')}Lengkapi</button>`:`<button class="ok sm" data-a=aju data-id="${u.id}">${ic('send')}${u.status=='Perlu Perbaikan'?'Ajukan Ulang':'Ajukan'}</button>`}
 if(isA()&&['Diajukan','Diverifikasi','Diproses'].includes(u.status))return`<a class="btn sm" href="#usulan/${u.id}">${ic('check')}${u.status=='Diajukan'?'Verifikasi':'Unggah SK'}</a>`;
 return`<span class=muted style="font-size:13px">${u.status=='Ditolak'?'Lihat catatan':u.status=='Perlu Perbaikan'?'Menunggu perbaikan':isA()&&u.status=='Draf'?'Draf sekolah':'Menunggu proses'}</span>`};
async function viewJenis(k,arg){const j=J[k];const[us,bk]=await Promise.all([db.list('jg_usulan'),db.list('jg_berkas')]),all=us.filter(u=>u.jenis==j.n);
 let q='',fk='',fg='';const pr=u=>(isA()?{'Diajukan':0,'Diverifikasi':1,'Diproses':1}:{'Perlu Perbaikan':0,'Draf':1})[u.status]??2;all.sort((a,b)=>pr(a)-pr(b)||String(b.updated_at||b.created_at).localeCompare(String(a.updated_at||a.created_at)));
 const n=f=>all.filter(f).length;
 $('#main').innerHTML=`<section class=jh style="--jc:${j.c}"><span class=jhi>${ic(j.ic)}</span><div class=jht><h2>${esc(j.t)}</h2><p>${esc(j.d)}</p><div class=jst><span><b>${all.length}</b> usulan</span><span><b>${n(u=>['Diajukan','Diverifikasi','Diproses'].includes(u.status))}</b> diproses</span><span><b>${n(u=>u.status=='SK Terbit')}</b> SK terbit</span></div></div><button class=jha id=add>${ic('plus')}Tambah Usulan</button></section>
 <section class=card>
  <div class=lh><div class=chips role=group aria-label="Saring status">${GR.map(([v,l])=>`<button class="chip2 ${fg==v?'on':''}" data-g="${v}">${l} <em></em></button>`).join('')}</div>
  <div class=lb><input type=search id=q placeholder="Cari nama atau NIP…" aria-label="Cari usulan">${isA()?`<select id=fk aria-label="Asal usulan">${unitOpt('','Semua asal usulan')}</select>`:''}</div></div>
  <div id=tb></div>
 </section>
 <details class="card syb"><summary>${ic('clip')}<b>Persyaratan Berkas ${esc(j.n)}</b><span class=muted>urutan isi PDF gabungan</span></summary>${syaratHTML(k)}</details>`;
 const cari=u=>(!fk||u.npsn==fk)&&(!q||[u.nama,u.nip,u.no_sk,sekNama(u.npsn)].join(' ').toLowerCase().includes(q));
 const dr=()=>{const f=(GR.find(g=>g[0]==fg)||GR[0])[2],r=all.filter(u=>cari(u)&&f(u));
  $$('[data-g]').forEach(x=>{const f2=(GR.find(g=>g[0]==x.dataset.g)||GR[0])[2];x.querySelector('em').textContent=all.filter(u=>cari(u)&&f2(u)).length});
  $('#tb').innerHTML=r.length?`<div class=ul>${r.map(u=>{const g=gabOf(bk,u.id);return`<div class=ur>
   <a class=uav href="#usulan/${u.id}" style="--jc:${j.c}" aria-label="Buka ${esc(u.nama)}">${esc((u.nama||'?').replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'?')}</a>
   <a class=ut href="#usulan/${u.id}"><b>${esc(u.nama)}</b><small>${esc(u.nip||'NIP belum diisi')}${isA()?' · '+(u.npsn==CD?'Cabang Dinas':esc(sekNama(u.npsn))):''}</small></a>
   <span class=us>${bd(u.status)}<small>${u.status=='SK Terbit'?'SK '+esc(u.no_sk||'')+' · '+tgl(u.tgl_sk):u.diajukan_at?'Diajukan '+tgl(u.diajukan_at):'Dibuat '+tgl(u.created_at)}</small></span>
   <span class=uf title="${g?esc(g.nama_file):'PDF belum diunggah'}">${g?`<button class="ghost sm" data-v="${g.id}">${ic('file')}PDF</button>`:'<span class="muted nf">Belum ada PDF</span>'}</span>
   <span class=ua>${aksiBaris(u,bk)}</span></div>`}).join('')}</div>`
  :`<div class=empty>${all.length?'Tidak ada usulan pada saringan ini.':`<div class=emi style="--jc:${j.c}">${ic(j.ic)}</div><b>Belum ada usulan ${esc(j.n)}</b><p class=muted style="margin:4px 0 14px">Tekan <b>Tambah Usulan</b> untuk mengisi data dan mengunggah berkas.</p><button id=add2>${ic('plus')}Tambah Usulan</button>`}</div>`;
  if($('#add2'))$('#add2').onclick=()=>formUsulan(k);
  $$('#tb [data-v]').forEach(b=>b.onclick=()=>stor.view(bk.find(x=>x.id==b.dataset.v).path));
  $$('#tb [data-a]').forEach(b=>b.onclick=()=>{const u=all.find(x=>x.id==b.dataset.id);b.dataset.a=='sk'?stor.open(u.sk_path,u.sk_nama):b.dataset.a=='aju'?ajukan(u,bk):formUsulan(k,u)})};
 $('#q').oninput=e=>{q=e.target.value.toLowerCase();dr()};if($('#fk'))$('#fk').onchange=e=>{fk=e.target.value;dr()};
 $$('[data-g]').forEach(b=>b.onclick=()=>{fg=b.dataset.g;$$('[data-g]').forEach(x=>x.classList.toggle('on',x==b));dr()});
 $('#add').onclick=()=>formUsulan(k);dr();
 if(arg=='baru'){history.replaceState(null,'','#'+k);formUsulan(k)}}

// ---------- formulir usulan lengkap: data pegawai + data usulan + unggah PDF ----------
async function formUsulan(k,u){const j=J[k],d={...(u?.detail||{})},pgAll=await db.list('jg_pegawai','nama',true),bk=u?await db.list('jg_berkas'):[],g0=u?gabOf(bk,u.id):null;
 let np=u?u.npsn:isA()?(S.tnp||''):S.npsn,file=null;
 const fld=([key,l,t,o])=>`<div class="${t=='area'?'full':''}" data-w="${key}"><label for="f_${key}">${l}${REQ[k].includes(key)?' <span class=req>*</span>':''}</label>${t=='sel'?`<select id="f_${key}" name="${key}"><option value="">Pilih…</option>${o.map(x=>`<option ${d[key]==x?'selected':''}>${esc(x)}</option>`).join('')}</select>`:t=='area'?`<textarea id="f_${key}" name="${key}" rows=2>${esc(d[key])}</textarea>`:`<input id="f_${key}" name="${key}" type="${t}" value="${esc(d[key])}" ${o?`placeholder="${esc(o)}"`:''}>`}</div>`;
 modal(`<div class=fh style="--jc:${j.c}"><span class=jhi>${ic(j.ic)}</span><div><h3>${u?'Ubah':'Tambah'} Usulan ${esc(j.n)}</h3><p>${u?esc(u.nama)+' · '+esc(sekNama(u.npsn)):'Isi data, unggah PDF berkas, lalu ajukan.'}</p></div><button class=x onclick="close_()" aria-label="Tutup">${ic('x')}</button></div>
 <form id=fu novalidate>
 ${u?.status=='Perlu Perbaikan'&&u.catatan?`<div class=note style="margin-top:0"><b>Catatan perbaikan:</b> ${esc(u.catatan)}</div>`:''}
 <fieldset class=fs><legend><span class=sn>1</span>Pegawai yang diusulkan</legend>
  ${isA()&&!u?`<div class=fg><div><label for=f_asal>Asal usulan <span class=req>*</span></label><select id=f_asal>${unitOpt(np,'Pilih sekolah atau Cabang Dinas…')}</select></div><div></div></div>`:''}
  <div class=fg><div class=full><label for=f_nama>Nama lengkap <span class=req>*</span></label><input id=f_nama name=nama list=dl_pg autocomplete=off value="${esc(u?.nama)}" placeholder="Ketik nama, atau pilih dari Data Pegawai"><datalist id=dl_pg></datalist><small class=muted id=f_hint></small></div>
  <div><label for=f_nip>NIP / NI PPPK</label><input id=f_nip name=nip inputmode=numeric value="${esc(u?.nip)}"></div>
  <div><label for=f_pangkat>Pangkat / Golongan</label><select id=f_pangkat name=pangkat><option value="">Pilih…</option>${PG.map(x=>`<option ${d.pangkat==x?'selected':''}>${x}</option>`).join('')}</select></div>
  <div class=full><label for=f_jabatan>Jabatan</label><input id=f_jabatan name=jabatan value="${esc(d.jabatan)}" placeholder="mis. Guru Ahli Muda"></div></div>
 </fieldset>
 <fieldset class=fs><legend><span class=sn>2</span>Data ${esc(j.n)}</legend><div class=fg>${j.f.map(fld).join('')}</div></fieldset>
 <fieldset class=fs><legend><span class=sn>3</span>Berkas persyaratan</legend>
  <label class=drop id=dz><input type=file id=f_pdf accept=".pdf,application/pdf" hidden><span class=dzi>${ic('up')}</span><span class=dzt id=dzt>${g0?`<b>${esc(g0.nama_file)}</b><small>${ukuran(g0.ukuran||0)} · sudah diunggah. Klik untuk mengganti.</small>`:`<b>Pilih atau seret PDF gabungan ke sini</b><small>Satu file PDF berisi semua berkas sesuai urutan di bawah, maksimal 20 MB.</small>`}</span></label>
  <details class=isiw open><summary>Isi PDF, sesuai urutan</summary><div id=f_isi></div></details>
 </fieldset>
 <label class=cek><input type=checkbox id=f_ok>Saya sudah memastikan PDF berisi semua berkas wajib (<span class=req>*</span>) sesuai urutan.</label>
 <div class=mf><button type=button class=ghost onclick="close_()">Batal</button><button type=button class=ghost id=f_draf>${ic('check')}Simpan Draf</button><button type=submit class=ok id=f_aju>${ic('send')}${u?.status=='Perlu Perbaikan'?'Simpan &amp; Ajukan Ulang':'Simpan &amp; Ajukan'}</button></div>
 </form>`,'860px');
 const val=()=>{const o={};j.f.forEach(([key])=>o[key]=($('#f_'+key)?.value||'').trim());o.pangkat=$('#f_pangkat').value;o.jabatan=$('#f_jabatan').value.trim();return o};
 // isi PDF & kolom yang tampil menyesuaikan pilihan
 const sync=()=>{const v=val();$('#f_isi').innerHTML=isiPDF(k,v);const ap=$('[data-w=alasan_penting]');if(ap)ap.hidden=v.jenis_cuti!='Cuti Karena Alasan Penting'};
 const pgUnit=()=>pgAll.filter(p=>p.npsn==np);
 const isiPg=()=>{$('#dl_pg').innerHTML=pgUnit().map(p=>`<option value="${esc(p.nama)}">${esc([p.nip,p.jenis,p.pangkat].filter(Boolean).join(' · '))}</option>`).join('');$('#f_hint').textContent=np?(pgUnit().length?`${pgUnit().length} nama tersedia dari Data Pegawai ${np==CD?'Cabang Dinas':'sekolah ini'}.`:'Belum ada Data Pegawai untuk unit ini; ketik nama secara manual.'):'Pilih asal usulan dulu.'};
 const pakai=p=>{$('#f_nip').value=p.nip||'';if(p.pangkat)$('#f_pangkat').value=p.pangkat;$('#f_jabatan').value=p.jabatan||'';const st=$('#f_status_kep'),jk=$('#f_jenis_kp'),pl=$('#f_pangkat_lama');if(st&&p.status)st.value=p.status;if(jk&&p.jenis)jk.value=p.jenis=='Guru'?'Jabatan Fungsional Guru':'Reguler (PNS Non Guru)';if(pl&&p.pangkat&&!pl.value)pl.value=p.pangkat;sync()};
 let pid=u?.pegawai_id||null;
 $('#f_nama').oninput=()=>{const p=pgUnit().find(x=>x.nama==$('#f_nama').value);pid=p?p.id:null;if(p)pakai(p)};
 if($('#f_asal'))$('#f_asal').onchange=e=>{np=S.tnp=e.target.value;pid=null;isiPg()};
 $$('#fu select,#fu input[type=date]').forEach(x=>x.addEventListener('change',sync));
 const dz=$('#dz'),fi=$('#f_pdf'),pilih=f=>{const er=fileOk(f,true);if(er){toast(er);return}file=f;$('#dzt').innerHTML=`<b>${esc(f.name)}</b><small>${ukuran(f.size)} · siap diunggah saat disimpan.</small>`;dz.classList.add('ok')};
 fi.onchange=()=>fi.files[0]&&pilih(fi.files[0]);
 ['dragenter','dragover'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.add('ov')}));['dragleave','drop'].forEach(t=>dz.addEventListener(t,e=>{e.preventDefault();dz.classList.remove('ov')}));
 dz.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)pilih(f)});
 isiPg();sync();
 const simpan=async aju=>{const nm=$('#f_nama').value.trim(),det=val();
  if(!np)return toast('Pilih asal usulan (sekolah atau Cabang Dinas).');if(!nm){toast('Nama pegawai wajib diisi.');return $('#f_nama').focus()}
  if(aju){const kd=kurangData(k,det);if(kd.length)return toast('Lengkapi: '+kd.join(', ')+'.');if(!file&&!g0)return toast('Unggah PDF gabungan berkas persyaratan.');if(cutiDekat(k,det))return toast('Cuti tahunan diajukan paling lambat 7 hari sebelum tanggal mulai cuti.');if(!$('#f_ok').checked){toast('Centang pernyataan bahwa PDF sudah lengkap.');return $('#f_ok').focus()}}
  const bs=$$('#fu .mf button');bs.forEach(b=>b.disabled=true);
  try{let r=await db.save('jg_usulan',{...(u?{id:u.id}:{npsn:np,status:'Draf'}),jenis:j.n,pegawai_id:pid,nama:nm,nip:$('#f_nip').value.trim(),detail:det});
   if(!u)await riwayat(r,'Draf','Usulan dibuat');
   if(file){toast('Mengunggah '+file.name+'…');await unggahGab(r,file,bk)}
   if(aju){r=await db.save('jg_usulan',{id:r.id,status:'Diajukan'});await riwayat(r,'Diajukan',u?.status=='Perlu Perbaikan'?'Diajukan ulang setelah perbaikan':'Usulan diajukan ke Cabang Dinas')}
   close_();toast(aju?`Usulan ${j.n} ${nm} berhasil diajukan.`:`Draf usulan ${nm} tersimpan.${file||g0?'':' Jangan lupa unggah PDF sebelum mengajukan.'}`);route()}
  catch(x){toast(x.message);bs.forEach(b=>b.disabled=false)}};
 $('#f_draf').onclick=()=>simpan(false);$('#fu').onsubmit=e=>{e.preventDefault();simpan(true)};
}

// ---------- detail usulan ----------
async function viewUsulan(id){const u=await db.get('jg_usulan',id);if(!u){$('#main').innerHTML=`<div class="card empty" style="margin-top:18px">Usulan tidak ditemukan atau Anda tidak punya akses.<br><br><a class=btn href="#home">Kembali ke Dashboard</a></div>`;return}
 const k=JN[u.jenis],j=J[k],bk=(await db.list('jg_berkas')).filter(b=>b.usulan_id==id),rw=(await db.list('jg_riwayat','created_at',true)).filter(r=>r.usulan_id==id),d=u.detail||{};
 const ed=bisaUbah(u),kd=kurangData(k,d),g=gabOf(bk,u.id),lain=bk.filter(b=>b.syarat!=GAB),ct=cutiDekat(k,d);drawNav(k,S.nb||{});
 const vf=f=>{const v=d[f[0]];return f[2]=='date'?tgl(v):f[2]=='number'&&v?'Rp '+NF(v):esc(v||'-')};
 $('#main').innerHTML=`<div class=ph><div><p><a href="#${k}" style="text-decoration:none">${ic('left')} Daftar Usulan ${esc(j.n)}</a></p><h2>${esc(u.nama)}</h2><p>${esc(u.jenis)} · ${esc(sekNama(u.npsn))}</p></div><div class=acts>${bd(u.status)}</div></div>
 ${u.status=='Perlu Perbaikan'&&u.catatan?`<div class=note><b>Perlu perbaikan:</b> ${esc(u.catatan)}</div>`:''}${u.status=='Ditolak'&&u.catatan?`<div class="note r"><b>Ditolak:</b> ${esc(u.catatan)}</div>`:''}
 ${u.status=='SK Terbit'?`<div class="note g stb"><span><b>SK sudah terbit.</b> No. ${esc(u.no_sk||'-')} tanggal ${tgl(u.tgl_sk)}</span><button class="ok sm" id=dsk>${ic('down')}Download SK</button></div>`:''}
 <div class=dg style="margin-top:14px"><div>
  <section class=card><div class=ch><h3>${ic('file')}Data Usulan</h3>${ed?`<button class="${kd.length?'warn':'ghost'} sm" id=ubah>${ic('edit')}${kd.length?'Lengkapi Data':'Ubah Data'}</button>`:''}</div>${ed&&kd.length?`<div class=note style="margin:0 0 12px">Data belum lengkap: ${kd.map(esc).join(', ')}.</div>`:''}<dl class=dl><dt>Nama</dt><dd>${esc(u.nama)}</dd><dt>NIP / NI PPPK</dt><dd>${esc(u.nip||'-')}</dd><dt>Sekolah</dt><dd>${esc(sekNama(u.npsn))} (NPSN ${esc(u.npsn)})</dd><dt>Pangkat / Golongan</dt><dd>${esc(d.pangkat||'-')}</dd><dt>Jabatan</dt><dd>${esc(d.jabatan||'-')}</dd>${j.f.map(f=>`<dt>${f[1]}</dt><dd>${vf(f)}</dd>`).join('')}<dt>Diajukan</dt><dd>${u.diajukan_at?tgl(u.diajukan_at):'Belum diajukan'}</dd></dl></section>
  <section class=card style="margin-top:16px"><div class=ch><h3>${ic('clip')}Berkas Persyaratan (PDF Gabungan)</h3></div>
  <div class=syr><span class="st ${g?'y':'n'}">${ic(g?'check':'file')}</span><span class=sx><b>${g?esc(g.nama_file):'Belum ada PDF gabungan'}</b><small>${g?ukuran(g.ukuran||0)+' · diunggah '+tgl(g.created_at):'Gabungkan semua berkas menjadi satu PDF (maks. 20 MB)'}</small></span><span class=sa>${g?`<button class="ghost sm" data-v="${g.id}">${ic('eye')}Lihat</button>`:''}${ed?`<button class=sm id=upg>${ic('up')}${g?'Ganti PDF':'Unggah PDF'}</button>`:''}</span></div>
  ${lain.length?`<div class=syr><span class="st n">${ic('info')}</span><span class=sx><b>Berkas lain</b>${lain.map(b=>`<small>${esc(b.syarat)}: ${esc(b.nama_file)}</small>`).join('<br>')}</span><span class=sa>${lain.map(b=>`<button class="ghost sm" data-v="${b.id}">${ic('eye')}Lihat</button>${ed?`<button class="danger sm" data-rm="${b.id}" aria-label="Hapus ${esc(b.nama_file)}">${ic('trash')}</button>`:''}`).join('')}</span></div>`:''}
  <p style="margin-top:12px;font-weight:600;font-size:13.5px">Isi PDF gabungan, sesuai urutan:</p>${isiPDF(k,d)}
  ${j.cat?`<div class=note style="margin-top:10px"><ul style="margin:0;padding-left:18px">${j.cat.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>`:''}</section>
  ${ed?`<section class=card style="margin-top:16px"><div class=ch><h3>${ic('send')}Ajukan Usulan</h3></div>${cekAju(u,bk)?`<p class="${ct?'req':'muted'}">${esc(cekAju(u,bk))}</p>`:`<p>PDF gabungan sudah diunggah. Usulan siap diajukan ke Cabang Dinas.</p>`}<div class=mf style="justify-content:flex-start">${u.status=='Draf'?`<button class=danger id=hd>${ic('trash')}Hapus Draf</button>`:''}<button id=aju ${cekAju(u,bk)?'disabled':''}>${ic('send')}${u.status=='Perlu Perbaikan'?'Ajukan Ulang':'Ajukan ke Cabang Dinas'}</button></div></section>`:''}
 </div><div>
  ${isA()?`<section class=card><div class=ch><h3>${ic('check')}Verifikasi &amp; Proses</h3></div>${u.status=='Draf'?'<p class=muted>Usulan masih draf di sekolah dan belum diajukan.</p>':`<label for=vs>Ubah status</label><select id=vs>${['Diverifikasi','Perlu Perbaikan','Diproses','Ditolak'].map(s=>`<option ${u.status==s?'selected':''}>${s}</option>`).join('')}</select><label for=vc>Catatan untuk sekolah</label><textarea id=vc placeholder="Wajib diisi untuk Perlu Perbaikan atau Ditolak">${esc(u.status=='Perlu Perbaikan'||u.status=='Ditolak'?u.catatan:'')}</textarea><div class=mf><button id=vsv>${ic('check')}Simpan Status</button></div>`}</section>
  ${u.status=='Draf'?'':`<section class=card style="margin-top:16px"><div class=ch><h3>${ic('up')}${u.status=='SK Terbit'?'Ganti SK':'Unggah SK'}</h3></div><form id=fsk><div class=fg><div><label for=sn>Nomor SK <span class=req>*</span></label><input id=sn value="${esc(u.no_sk)}" required></div><div><label for=st>Tanggal SK <span class=req>*</span></label><input id=st type=date value="${esc(u.tgl_sk)}" required></div><div class=full><label for=sf>Berkas SK (PDF/JPG/PNG, maks. 20 MB) <span class=req>*</span></label><input id=sf type=file accept=".pdf,.jpg,.jpeg,.png"></div></div>${u.sk_nama?`<p class=muted style="font-size:12.5px;margin-top:6px">SK saat ini: ${esc(u.sk_nama)}</p>`:''}<div class=mf><button class=ok>${ic('up')}Unggah &amp; Terbitkan SK</button></div></form></section>`}`:''}
  <section class=card ${isA()?'style="margin-top:16px"':''}><div class=ch><h3>${ic('upd')}Riwayat Usulan</h3></div><ul class=tl>${rw.map(r=>`<li><b>${esc(r.status)}</b><small>${tgl(r.created_at)} · ${new Date(r.created_at).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})} · ${esc(r.oleh||'-')}</small>${r.catatan?`<p>${esc(r.catatan)}</p>`:''}</li>`).join('')||'<li><small>Belum ada riwayat.</small></li>'}</ul></section>
 </div></div>`;
 if($('#dsk'))$('#dsk').onclick=()=>stor.open(u.sk_path,u.sk_nama);
 $$('[data-v]').forEach(b=>b.onclick=()=>{const f=bk.find(x=>x.id==b.dataset.v);stor.view(f.path)});
 if(ed){$('#ubah').onclick=()=>formUsulan(k,u);
  $('#upg').onclick=()=>formUsulan(k,u);
  $$('[data-rm]').forEach(b=>b.onclick=async()=>{const f=bk.find(x=>x.id==b.dataset.rm);if(!await ask(`Hapus berkas <b>${esc(f.nama_file)}</b>?`,'Hapus berkas'))return;try{await db.del('jg_berkas',f.id);await stor.rm(f.path);toast('Berkas dihapus.');route()}catch(x){toast(x.message)}});
  $('#aju').onclick=()=>ajukan(u,bk);
  if($('#hd'))$('#hd').onclick=async()=>{if(!await ask('Hapus draf usulan ini beserta berkasnya?','Hapus draf'))return;try{for(const b of bk)await stor.rm(b.path);await db.del('jg_usulan',u.id);toast('Draf dihapus.');location.hash=k}catch(x){toast(x.message)}}}
 if(isA()&&$('#vsv')&&u.status!='Draf')$('#vsv').onclick=async()=>{const s=$('#vs').value,c=$('#vc').value.trim();if(['Perlu Perbaikan','Ditolak'].includes(s)&&!c){toast('Tulis catatan untuk sekolah.');return $('#vc').focus()}
  try{const r=await db.save('jg_usulan',{id:u.id,status:s,catatan:c||null});await riwayat(r,s,c);toast('Status diperbarui: '+s);route()}catch(x){toast(x.message)}};
 if(isA()&&$('#fsk'))$('#fsk').onsubmit=async e=>{e.preventDefault();const no=$('#sn').value.trim(),tg=$('#st').value,f=$('#sf').files[0];if(!no||!tg)return toast('Isi nomor dan tanggal SK.');if(!f&&!u.sk_path)return toast('Pilih berkas SK.');if(f){const er=fileOk(f);if(er)return toast(er)}
  const b=$('#fsk button');b.disabled=true;try{let p=u.sk_path,nm=u.sk_nama;if(f){p=`sk/${u.npsn}/${u.id}/${Date.now()}-${aman(f.name)}`;await stor.up(p,f);nm=f.name;if(u.sk_path&&u.sk_path!=p)await stor.rm(u.sk_path)}
   const r=await db.save('jg_usulan',{id:u.id,status:'SK Terbit',no_sk:no,tgl_sk:tg,sk_path:p,sk_nama:nm});await riwayat(r,'SK Terbit','SK No. '+no);toast('SK terbit dan bisa diunduh sekolah.');route()}catch(x){toast(x.message);b.disabled=false}};
}

// ---------- Download SK ----------
async function viewDownload(){const all=(await db.list('jg_usulan','tgl_sk')).filter(u=>u.status=='SK Terbit');let q='',fj='';
 $('#main').innerHTML=`<div class=ph><div><h2>Download SK</h2><p>SK yang sudah terbit${isA()?' untuk seluruh sekolah':' untuk '+esc(S.sekolah)}</p></div></div><div class=card><div class=bar><input type=search id=q placeholder="Cari nama, NIP, nomor SK…" aria-label="Cari SK"><select id=fj aria-label="Filter jenis"><option value="">Semua jenis</option>${JK.map(k=>`<option>${J[k].n}</option>`).join('')}</select></div><div class=tw id=tb></div></div>`;
 const dr=()=>{const r=all.filter(u=>(!fj||u.jenis==fj)&&(!q||[u.nama,u.nip,u.no_sk,sekNama(u.npsn)].join(' ').toLowerCase().includes(q)));
  $('#tb').innerHTML=r.length?`<table class=t><thead><tr><th>Jenis</th><th>Nama / NIP</th>${isA()?'<th>Sekolah</th>':''}<th>Nomor SK</th><th>Tanggal SK</th><th></th></tr></thead><tbody>${r.map(u=>`<tr><td>${esc(u.jenis)}</td><td><b>${esc(u.nama)}</b><br><small class=muted>${esc(u.nip||'-')}</small></td>${isA()?`<td>${esc(sekNama(u.npsn))}</td>`:''}<td>${esc(u.no_sk||'-')}</td><td>${tgl(u.tgl_sk)}</td><td class=a><button class="ok sm" data-d="${u.id}">${ic('down')}Download</button> <a class="btn ghost sm" href="#usulan/${u.id}">${ic('eye')}</a></td></tr>`).join('')}</tbody></table>`:`<div class=empty>${all.length?'Tidak ada SK yang cocok.':'Belum ada SK yang terbit.'}</div>`;
  $$('[data-d]').forEach(b=>b.onclick=()=>{const u=all.find(x=>x.id==b.dataset.d);stor.open(u.sk_path,u.sk_nama)})};
 $('#q').oninput=e=>{q=e.target.value.toLowerCase();dr()};$('#fj').onchange=e=>{fj=e.target.value;dr()};dr()}

// ---------- Pelaporan ----------
async function viewLapor(){const all=await db.list('jg_usulan'),TH=[...new Set(all.map(u=>(u.diajukan_at||u.created_at||'').slice(0,4)).filter(Boolean))].sort().reverse();let th=TH[0]||String(new Date().getFullYear());
 const dt=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
 $('#main').innerHTML=`<div class="ph noprint"><div><h2>Pelaporan</h2><p>Rekap usulan per jenis dan status${isA()?', serta per sekolah':''}</p></div><div class=acts><select id=th aria-label="Tahun" style="width:auto">${(TH.length?TH:[th]).map(t=>`<option>${t}</option>`).join('')}</select><button class=ghost id=ex>${ic('down')}Ekspor CSV</button><button id=pr>${ic('print')}Cetak</button></div></div>
 <div class=card id=lap></div>`;
 const dr=()=>{const d=all.filter(u=>u.status!='Draf'&&(u.diajukan_at||u.created_at||'').startsWith(th)),S2=ST.filter(s=>s!='Draf'),c=(a,f)=>a.filter(f).length;
  $('#lap').innerHTML=`<div class=kop><img src="img/logo.png" alt=""><div>PEMERINTAH PROVINSI MALUKU UTARA · DINAS PENDIDIKAN DAN KEBUDAYAAN</div><b>CABANG DINAS PENDIDIKAN KOTA TERNATE</b><b>REKAP USULAN JOUGURU TAHUN ${esc(th)}${isA()?'':' · '+esc(S.sekolah)}</b></div>
  <h3 style="color:var(--n);margin-bottom:10px">Rekap per Jenis Usulan · ${esc(th)}</h3><div class=tw><table class=t><thead><tr><th>Jenis</th>${S2.map(s=>`<th>${s}</th>`).join('')}<th>Total</th></tr></thead><tbody>${JK.map(k=>{const a=d.filter(u=>u.jenis==J[k].n);return`<tr><td><b>${J[k].n}</b></td>${S2.map(s=>`<td class=n>${c(a,u=>u.status==s)}</td>`).join('')}<td class=n><b>${a.length}</b></td></tr>`}).join('')}<tr><td><b>Total</b></td>${S2.map(s=>`<td class=n><b>${c(d,u=>u.status==s)}</b></td>`).join('')}<td class=n><b>${d.length}</b></td></tr></tbody></table></div>
  ${isA()?`<h3 style="color:var(--n);margin:18px 0 10px">Rekap per Sekolah dan Cabang Dinas</h3><div class=tw><table class=t><thead><tr><th>No</th><th>Sekolah</th><th>NPSN</th>${JK.map(k=>`<th>${J[k].n}</th>`).join('')}<th>Proses</th><th>SK Terbit</th><th>Total</th></tr></thead><tbody>${[{npsn:CD,nama:CDN},...S.sk].map((s,i)=>{const a=d.filter(u=>u.npsn==s.npsn);return`<tr><td>${i+1}</td><td>${s.npsn==CD?'<b>'+esc(s.nama)+'</b>':esc(s.nama)}</td><td>${s.npsn==CD?'-':esc(s.npsn)}</td>${JK.map(k=>`<td class=n>${c(a,u=>u.jenis==J[k].n)}</td>`).join('')}<td class=n>${c(a,aktif)}</td><td class=n>${c(a,u=>u.status=='SK Terbit')}</td><td class=n><b>${a.length}</b></td></tr>`}).join('')}</tbody></table></div>`:''}
  <div class=ttd>Ternate, ${dt}<br>Kepala Cabang Dinas Pendidikan<br>Kota Ternate<br><br><br><br><b><u>${esc(S.set.kepala||'Kepala Cabang Dinas')}</u></b><br>NIP. ${esc(S.set.nip||'-')}</div><div style="clear:both"></div>`;
  $('#ex').onclick=()=>dl(`rekap-usulan-${th}.csv`,csv(d,[[u=>sekNama(u.npsn),'Sekolah'],['npsn','NPSN'],['jenis','Jenis'],['nama','Nama'],['nip','NIP'],['status','Status'],[u=>(u.diajukan_at||'').slice(0,10),'Diajukan'],['no_sk','No SK'],['tgl_sk','Tanggal SK']]))};
 $('#th').onchange=e=>{th=e.target.value;dr()};$('#pr').onclick=()=>print();dr()}

// ---------- Data Pegawai ----------
const PF=[['nama','Nama lengkap','text',1],['nip','NIP / NI PPPK','text'],['jenis','Jenis','sel',JP,1],['status','Status','sel',['PNS','PPPK'],1],['pangkat','Pangkat/Golongan','sel',PG],['jabatan','Jabatan','text'],['tmt_cpns','TMT CPNS/PPPK','date'],['tgl_lahir','Tanggal Lahir','date'],['no_hp','No. HP','text']];
async function viewPegawai(){const all=await db.list('jg_pegawai','nama',true);let q='',fk='',fj='';
 $('#main').innerHTML=`<div class=ph><div><h2>Data Pegawai</h2><p>Guru dan tenaga kependidikan ${isA()?'seluruh sekolah':esc(S.sekolah)}. Dipakai untuk mengisi usulan.</p></div><div class=acts><button class=ghost id=tp>${ic('file')}Template CSV</button><label class="btn ghost">${ic('up')}Impor CSV<input type=file id=im accept=".csv,.txt" hidden></label><button class=ghost id=ex>${ic('down')}Ekspor</button><button id=add>${ic('plus')}Tambah Pegawai</button></div></div>
 <div class=card><div class=bar><input type=search id=q placeholder="Cari nama atau NIP…" aria-label="Cari pegawai"><select id=fj aria-label="Filter jenis"><option value="">Semua jenis</option>${(isA()?JP:['Guru','Tendik']).map(x=>`<option>${x}</option>`).join('')}</select>${isA()?`<select id=fk aria-label="Filter asal usulan">${unitOpt('','Semua sekolah & Cabang Dinas')}</select>`:''}</div><div class=tw id=tb></div><p class=muted id=cnt style="margin-top:8px;font-size:13px"></p></div>`;
 const dr=()=>{const r=all.filter(p=>(!fk||p.npsn==fk)&&(!fj||p.jenis==fj)&&(!q||[p.nama,p.nip].join(' ').toLowerCase().includes(q)));$('#cnt').textContent=`${r.length} dari ${all.length} pegawai`;
  $('#tb').innerHTML=r.length?`<table class=t><thead><tr><th>Nama / NIP</th>${isA()?'<th>Sekolah</th>':''}<th>Jenis</th><th>Status</th><th>Pangkat</th><th>Jabatan</th><th></th></tr></thead><tbody>${r.map(p=>`<tr><td><b>${esc(p.nama)}</b><br><small class=muted>${esc(p.nip||'-')}</small></td>${isA()?`<td>${esc(sekNama(p.npsn))}</td>`:''}<td>${esc(p.jenis||'-')}</td><td>${esc(p.status||'-')}</td><td>${esc(p.pangkat||'-')}</td><td>${esc(p.jabatan||'-')}</td><td class=a><button class="ghost sm" data-e="${p.id}" aria-label="Ubah ${esc(p.nama)}">${ic('edit')}</button> <button class="danger sm" data-h="${p.id}" aria-label="Hapus ${esc(p.nama)}">${ic('trash')}</button></td></tr>`).join('')}</tbody></table>`:`<div class=empty>${all.length?'Tidak ada pegawai yang cocok.':'Belum ada data pegawai. Tambah satu per satu atau impor dari CSV.'}</div>`;
  $$('[data-e]').forEach(b=>b.onclick=()=>formPegawai(all.find(x=>x.id==b.dataset.e)));
  $$('[data-h]').forEach(b=>b.onclick=async()=>{const p=all.find(x=>x.id==b.dataset.h);if(!await ask(`Hapus <b>${esc(p.nama)}</b> dari Data Pegawai? Usulan yang sudah dibuat tetap ada.`,'Hapus'))return;try{await db.del('jg_pegawai',p.id);toast('Pegawai dihapus.');route()}catch(x){toast(x.message)}})};
 $('#q').oninput=e=>{q=e.target.value.toLowerCase();dr()};$('#fj').onchange=e=>{fj=e.target.value;dr()};if($('#fk'))$('#fk').onchange=e=>{fk=e.target.value;dr()};
 $('#add').onclick=()=>formPegawai();
 const cols=[...(isA()?[['npsn','NPSN Sekolah (00000000 = Cabang Dinas)']]:[]),...PF.map(f=>[f[0],f[1]])];
 $('#tp').onclick=()=>dl('template-data-pegawai.csv',cols.map(c=>c[1]).join(';')+'\n'+(isA()?'60200723;':'')+'Contoh Nama, S.Pd;198001012005011001;Guru;PNS;III/c;Guru Ahli Muda;2005-01-01;1980-01-01;081234567890');
 $('#ex').onclick=()=>dl('data-pegawai.csv',csv(all,[[p=>sekNama(p.npsn),'Sekolah'],...cols]));
 $('#im').onchange=async e=>{const f=e.target.files[0];if(!f)return;const R=parseCSV(await f.text());if(R.length<2)return toast('Berkas CSV kosong.');const h=R[0].map(x=>x.trim().toLowerCase()),ix=cols.map(c=>h.indexOf(c[1].toLowerCase()));let ok=0,gg=[];
  for(const row of R.slice(1)){const o={};cols.forEach((c,i)=>{if(ix[i]>=0)o[c[0]]=(row[ix[i]]||'').trim()||null});o.npsn=isA()?o.npsn:S.npsn;if(!o.nama){continue}if(isA()&&o.npsn!=CD&&!S.sk.some(s=>s.npsn==o.npsn)){gg.push(o.nama+': NPSN tidak dikenal');continue}
   if(o.jenis&&!JP.includes(o.jenis))o.jenis=null;if(o.status&&!['PNS','PPPK'].includes(o.status))o.status=null;['tmt_cpns','tgl_lahir'].forEach(k=>{if(o[k]&&!/^\d{4}-\d{2}-\d{2}$/.test(o[k]))o[k]=null});
   try{await db.save('jg_pegawai',o);ok++}catch(x){gg.push(o.nama+': '+x.message)}}
  toast(`${ok} pegawai diimpor${gg.length?`, ${gg.length} gagal (${gg.slice(0,2).join('; ')})`:''}.`);route()};
 dr()}
function formPegawai(p={}){const fld=([k,l,t,o,w])=>`<div><label for="p_${k}">${l}${w?' <span class=req>*</span>':''}</label>${t=='sel'?`<select id="p_${k}" name=${k} ${w?'required':''}><option value="">Pilih…</option>${o.map(x=>`<option ${p[k]==x?'selected':''}>${x}</option>`).join('')}</select>`:`<input id="p_${k}" name=${k} type=${t} value="${esc(p[k])}" ${w?'required':''}>`}</div>`;
 modal(`${mh(p.id?'Ubah Pegawai':'Tambah Pegawai')}<form id=fp><div class=fg>${isA()?`<div class=full><label for=p_npsn>Sekolah / Unit <span class=req>*</span></label><select id=p_npsn name=npsn required>${unitOpt(p.npsn,'Pilih sekolah atau Cabang Dinas…')}</select></div>`:''}${PF.map(f=>f[0]=='jenis'&&!isA()?[f[0],f[1],f[2],['Guru','Tendik'],f[4]]:f).map(fld).join('')}</div><div class=mf><button type=button class=ghost onclick="close_()">Batal</button><button>${ic('check')}Simpan</button></div></form>`,'680px');
 $('#fp').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),o={};PF.forEach(([k])=>o[k]=String(fd.get(k)||'').trim()||null);o.npsn=isA()?fd.get('npsn'):S.npsn;if(!o.nama||!o.npsn||!o.jenis||!o.status)return toast('Lengkapi kolom bertanda *.');if(p.id)o.id=p.id;
  try{await db.save('jg_pegawai',o);close_();toast('Data pegawai tersimpan.');route()}catch(x){toast(x.message)}}}

// ---------- Agenda ----------
async function viewAgenda(){const ag=await db.list('jg_agenda','tanggal',true),td=ymd(new Date());
 $('#main').innerHTML=`<div class=ph><div><h2>Agenda dan Kalender</h2><p>Kegiatan Cabang Dinas Pendidikan Kota Ternate</p></div>${isA()?`<div class=acts><button id=add>${ic('plus')}Tambah Agenda</button></div>`:''}</div>
 <div class=g2 style="margin-top:0"><section class=card><div id=cal></div><p class=muted style="font-size:12.5px;margin-top:8px">Tanggal bercincin oranye memiliki agenda.${isA()?' Klik tanggal untuk menambah agenda.':''}</p></section>
 <section class=card><div class=ch><h3>${ic('agenda')}Daftar Agenda</h3></div><div id=al></div></section></div>`;
 const fa=(a={})=>{modal(`${mh(a.id?'Ubah Agenda':'Tambah Agenda')}<form id=fa><label for=a1>Judul kegiatan <span class=req>*</span></label><input id=a1 required value="${esc(a.judul)}"><div class=fg><div><label for=a2>Tanggal <span class=req>*</span></label><input id=a2 type=date required value="${esc(a.tanggal)}"></div><div><label for=a3>Waktu</label><input id=a3 value="${esc(a.waktu)}" placeholder="08.00 – 12.00"></div></div><label for=a4>Lokasi</label><input id=a4 value="${esc(a.lokasi)}" placeholder="Aula Cabang Dinas"><div class=mf>${a.id?`<button type=button class=danger id=ah>${ic('trash')}Hapus</button>`:''}<button type=button class=ghost onclick="close_()">Batal</button><button>${ic('check')}Simpan</button></div></form>`,'560px');
  $('#fa').onsubmit=async e=>{e.preventDefault();const o={judul:$('#a1').value.trim(),tanggal:$('#a2').value,waktu:$('#a3').value.trim()||null,lokasi:$('#a4').value.trim()||null};if(!o.judul||!o.tanggal)return toast('Isi judul dan tanggal.');if(a.id)o.id=a.id;try{await db.save('jg_agenda',o);close_();toast('Agenda tersimpan.');route()}catch(x){toast(x.message)}};
  if($('#ah'))$('#ah').onclick=async()=>{close_();if(!await ask('Hapus agenda ini?','Hapus'))return;try{await db.del('jg_agenda',a.id);toast('Agenda dihapus.');route()}catch(x){toast(x.message)}}};
 calW($('#cal'),ag,isA()?d=>fa({tanggal:d}):null);
 $('#al').innerHTML=ag.length?[...ag.filter(a=>a.tanggal>=td),...ag.filter(a=>a.tanggal<td).reverse()].map(a=>`<div class=li ${isA()?`data-a="${a.id}"`:''} style="${a.tanggal<td?'opacity:.6':''}">${agItem(a)}</div>`).join(''):'<p class=muted>Belum ada agenda.</p>';
 if(isA()){$('#add').onclick=()=>fa();$$('[data-a]').forEach(x=>x.onclick=()=>fa(ag.find(a=>a.id==x.dataset.a)))}}

// ---------- Informasi ----------
async function viewInfo(){const pn=(await db.list('jg_pengumuman')).sort((a,b)=>(b.tanggal||'')>(a.tanggal||'')?1:-1);
 $('#main').innerHTML=`<div class=ph><div><h2>Informasi Terbaru</h2><p>Pengumuman dan instruksi dari Cabang Dinas</p></div>${isA()?`<div class=acts><button id=add>${ic('plus')}Tulis Informasi</button></div>`:''}</div>
 <div class=card>${pn.map(p=>`<article style="padding:14px 0;border-bottom:1px solid var(--bd)"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><h3 style="font-size:16px;color:var(--n)">${esc(p.judul)}</h3><p class=muted style="font-size:12.5px">${tgl(p.tanggal)}${p.kategori?' | '+esc(p.kategori):''}</p></div>${isA()?`<span style="display:flex;gap:6px"><button class="ghost sm" data-e="${p.id}" aria-label="Ubah">${ic('edit')}</button><button class="danger sm" data-h="${p.id}" aria-label="Hapus">${ic('trash')}</button></span>`:''}</div><p style="margin-top:6px;white-space:pre-line">${esc(p.isi||'')}</p></article>`).join('')||'<p class=empty>Belum ada informasi.</p>'}</div>`;
 const fi=(p={})=>{modal(`${mh(p.id?'Ubah Informasi':'Tulis Informasi')}<form id=fi2><label for=i1>Judul <span class=req>*</span></label><input id=i1 required value="${esc(p.judul)}"><div class=fg><div><label for=i2>Tanggal</label><input id=i2 type=date value="${esc(p.tanggal||ymd(new Date()))}"></div><div><label for=i3>Kategori</label><select id=i3>${['Umum',...JK.map(k=>J[k].n)].map(x=>`<option ${p.kategori==x?'selected':''}>${x}</option>`).join('')}</select></div></div><label for=i4>Isi</label><textarea id=i4 rows=6>${esc(p.isi)}</textarea><div class=mf><button type=button class=ghost onclick="close_()">Batal</button><button>${ic('check')}Simpan</button></div></form>`);
  $('#fi2').onsubmit=async e=>{e.preventDefault();const o={judul:$('#i1').value.trim(),tanggal:$('#i2').value||null,kategori:$('#i3').value,isi:$('#i4').value.trim()};if(!o.judul)return toast('Isi judul.');if(p.id)o.id=p.id;try{await db.save('jg_pengumuman',o);close_();toast('Informasi tersimpan.');route()}catch(x){toast(x.message)}}};
 if(isA()){$('#add').onclick=()=>fi();$$('[data-e]').forEach(b=>b.onclick=()=>fi(pn.find(x=>x.id==b.dataset.e)));$$('[data-h]').forEach(b=>b.onclick=async()=>{if(!await ask('Hapus informasi ini?','Hapus'))return;try{await db.del('jg_pengumuman',b.dataset.h);toast('Informasi dihapus.');route()}catch(x){toast(x.message)}})}}

// ---------- Notifikasi ----------
async function viewNotif(){const nt=await notifs(),seen=localStorage['jg_seen_'+S.uid]||'';localStorage['jg_seen_'+S.uid]=new Date().toISOString();const b=$('#bell em');if(b)b.hidden=true;$('#nav a[data-k=notifikasi] .nb')?.remove();
 $('#main').innerHTML=`<div class=ph><div><h2>Notifikasi</h2><p>${isA()?'Usulan baru dari sekolah dan pengumuman':'Perubahan status usulan sekolah Anda dan pengumuman'}</p></div></div><div class=card>${nt.map(x=>`<div class=li data-href="${x.go}" style="${x.w>seen?'background:#f3f8ff':''}"><span class=lx style="background:${x.c}">${ic(x.i)}</span><span class=lt><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><span class=wk>${wkt(x.w)}</span></div>`).join('')||'<p class=empty>Belum ada notifikasi.</p>'}</div>`;
 $$('[data-href]').forEach(x=>x.onclick=()=>location.hash=x.dataset.href)}

// ---------- Pusat Bantuan ----------
async function viewBantuan(){const wa=(S.set.wa||'').replace(/\D/g,'').replace(/^0/,'62');
 $('#main').innerHTML=`<div class=ph><div><h2>Pusat Bantuan</h2><p>Panduan penggunaan JOUGURU dan persyaratan berkas</p></div>${wa?`<div class=acts><a class="btn ok" href="https://wa.me/${wa}" target=_blank rel=noopener>${ic('wa')}Tanya lewat WhatsApp</a></div>`:''}</div>
 <div class="faq card"><details open><summary>Bagaimana cara mengajukan usulan?</summary><ol><li>Pilih menu jenis usulan (KGB, Kenaikan Pangkat, Pensiun, Cuti, atau Mutasi), tekan tombol <b>Tambah Usulan</b> di sebelah kanan judul.</li><li>Pada formulir, pilih atau ketik nama pegawai lalu isi data usulannya.</li><li>Gabungkan (merge) semua berkas persyaratan menjadi <b>satu file PDF</b> sesuai urutan daftar (maks. 20 MB), lalu unggah di bagian <b>Berkas persyaratan</b> pada formulir yang sama.</li><li>Tekan <b>Simpan &amp; Ajukan</b>, atau <b>Simpan Draf</b> kalau belum lengkap. Pantau status di daftar usulan atau di Notifikasi.</li><li>Setelah SK terbit, tekan <b>Download SK</b> pada nama tersebut atau buka menu Download.</li></ol></details>
 <details><summary>Apa arti setiap status usulan?</summary><ul>${[['Draf','masih disiapkan sekolah, belum dikirim'],['Diajukan','sudah dikirim dan menunggu pemeriksaan'],['Diverifikasi','berkas sudah diperiksa dan lengkap'],['Perlu Perbaikan','ada yang harus diperbaiki; baca catatan, perbaiki, lalu ajukan ulang'],['Diproses','sedang diproses penerbitan SK'],['SK Terbit','SK bisa diunduh di menu Download'],['Ditolak','usulan tidak dapat diproses; baca catatan']].map(([s,t])=>`<li>${bd(s)} ${t}</li>`).join('')}</ul></details>
 <details><summary>Di mana mengunduh SK yang sudah terbit?</summary><p>Saring <b>SK Terbit</b> pada daftar usulan, buka menu <b>Download</b>, atau buka detail usulan, lalu tekan <b>Download SK</b>. Setiap sekolah hanya bisa melihat SK sekolahnya sendiri.</p></details>
 <details><summary>Lupa kata sandi atau NPSN tidak bisa masuk?</summary><p>Hubungi Admin JOUGURU di Cabang Dinas Pendidikan Kota Ternate${S.set.telepon?' ('+esc(S.set.telepon)+')':''}. Admin dapat membuat ulang kata sandi sekolah Anda.</p></details>
 ${JK.map(k=>`<details><summary>Persyaratan berkas ${esc(J[k].n)}</summary>${syaratHTML(k)}</details>`).join('')}</div>`}

// ---------- Pengaturan ----------
async function viewAtur(tab){const T=isA()?[['akun','Akun Saya'],['sekolah','Daftar Sekolah'],['akunsek','Akun Sekolah'],['umum','Kontak & Tanda Tangan']]:[['akun','Akun Saya']];tab=T.some(t=>t[0]==tab)?tab:'akun';
 $('#main').innerHTML=`<div class=ph><div><h2>Pengaturan</h2><p>${isA()?'Kelola sekolah, akun Admin Sekolah, dan kontak':'Akun dan kata sandi sekolah'}</p></div></div><div class=tabs>${T.map(([k,l])=>`<button data-t="${k}" class="${k==tab?'on':''}">${l}</button>`).join('')}</div><div id=tc></div>`;
 $$('[data-t]').forEach(b=>b.onclick=()=>location.hash='pengaturan/'+b.dataset.t);
 const tc=$('#tc');
 if(tab=='akun'){tc.innerHTML=`<div class=g2 style="margin-top:0"><section class=card><div class=ch><h3>${ic('user')}Akun Saya</h3></div><dl class=dl><dt>Nama</dt><dd>${esc(S.nama)}</dd><dt>Peran</dt><dd>${isA()?'Admin JOUGURU':'Admin Sekolah'}</dd>${isA()?'':`<dt>Sekolah</dt><dd>${esc(S.sekolah)}</dd><dt>NPSN (untuk masuk)</dt><dd>${esc(S.npsn)}</dd>`}</dl></section>
  <section class=card><div class=ch><h3>${ic('key')}Ganti Kata Sandi</h3></div><form id=fs><label for=s1>Kata sandi baru (minimal 6 karakter)</label><input id=s1 type=password autocomplete=new-password minlength=6 required><label for=s2>Ulangi kata sandi baru</label><input id=s2 type=password autocomplete=new-password required><div class=mf><button ${S.demo?'disabled':''}>${ic('check')}Simpan Kata Sandi</button></div>${S.demo?'<p class=muted style="font-size:12.5px">Tidak tersedia di mode demo.</p>':''}</form></section></div>`;
  $('#fs').onsubmit=async e=>{e.preventDefault();const a=$('#s1').value,b=$('#s2').value;if(a.length<6)return toast('Kata sandi minimal 6 karakter.');if(a!=b)return toast('Kedua kata sandi tidak sama.');const{error}=await S.sb.auth.updateUser({password:a});if(error)return toast('Gagal: '+error.message);e.target.reset();toast('Kata sandi berhasil diganti.')};return}
 if(tab=='sekolah'){const ak=S.demo?[]:await db.list('jg_akun').catch(()=>[]);tc.innerHTML=`<section class=card><div class=ch><h3>${ic('sekolah')}Daftar Sekolah (${S.sk.length})</h3><span style="display:flex;gap:8px;flex-wrap:wrap"><label class="btn ghost sm">${ic('up')}Impor CSV<input type=file id=im accept=".csv,.txt" hidden></label><button class=sm id=add>${ic('plus')}Tambah Sekolah</button></span></div><p class=muted style="font-size:13px;margin-bottom:10px">NPSN dipakai Admin Sekolah untuk masuk. Kolom CSV: NPSN;Nama;Jenjang;Status;Kecamatan.</p>
  <div class=tw><table class=t><thead><tr><th>No</th><th>NPSN</th><th>Nama Sekolah</th><th>Jenjang</th><th>Status</th><th>Kecamatan</th><th></th></tr></thead><tbody>${S.sk.map((s,i)=>`<tr><td>${i+1}</td><td>${esc(s.npsn)}</td><td>${esc(s.nama)}</td><td>${esc(s.jenjang||'-')}</td><td>${esc(s.status||'-')}</td><td>${esc(s.kecamatan||'-')}</td><td class=a><button class="ghost sm" data-e="${s.npsn}" aria-label="Ubah ${esc(s.nama)}">${ic('edit')}</button> <button class="danger sm" data-h="${s.npsn}" aria-label="Hapus ${esc(s.nama)}">${ic('trash')}</button></td></tr>`).join('')}</tbody></table></div></section>`;
  const fsk=(s={})=>{modal(`${mh(s.npsn?'Ubah Sekolah':'Tambah Sekolah')}<form id=fk><div class=fg><div><label for=k1>NPSN (8 angka) <span class=req>*</span></label><input id=k1 inputmode=numeric maxlength=8 value="${esc(s.npsn)}" ${s.npsn?'readonly title="NPSN tidak bisa diubah karena dipakai untuk masuk"':''} required></div><div><label for=k3>Jenjang <span class=req>*</span></label><select id=k3 required>${['SMA','SMK','SLB'].map(x=>`<option ${s.jenjang==x?'selected':''}>${x}</option>`).join('')}</select></div><div class=full><label for=k2>Nama sekolah <span class=req>*</span></label><input id=k2 value="${esc(s.nama)}" required></div><div><label for=k4>Status</label><select id=k4>${['Negeri','Swasta'].map(x=>`<option ${s.status==x?'selected':''}>${x}</option>`).join('')}</select></div><div><label for=k5>Kecamatan</label><input id=k5 value="${esc(s.kecamatan)}"></div></div><div class=mf><button type=button class=ghost onclick="close_()">Batal</button><button>${ic('check')}Simpan</button></div></form>`,'620px');
   $('#fk').onsubmit=async e=>{e.preventDefault();const o={npsn:$('#k1').value.trim(),nama:$('#k2').value.trim().toUpperCase(),jenjang:$('#k3').value,status:$('#k4').value,kecamatan:$('#k5').value.trim()||null};if(!/^\d{8}$/.test(o.npsn))return toast('NPSN harus 8 angka.');if(!o.nama)return toast('Isi nama sekolah.');if(!s.npsn&&S.sk.some(x=>x.npsn==o.npsn))return toast('NPSN ini sudah terdaftar.');
    try{await db.save('jg_sekolah',o,'npsn');close_();toast('Sekolah tersimpan.');await muatSK();route()}catch(x){toast(x.message)}}};
  $('#add').onclick=()=>fsk();$$('[data-e]').forEach(b=>b.onclick=()=>fsk(S.sk.find(s=>s.npsn==b.dataset.e)));
  $$('[data-h]').forEach(b=>b.onclick=async()=>{const s=S.sk.find(x=>x.npsn==b.dataset.h);if(!await ask(`Hapus <b>${esc(s.nama)}</b>? Akun sekolah, data pegawai, dan semua usulan sekolah ini ikut terhapus. Tindakan ini tidak bisa dibatalkan.`,'Hapus sekolah'))return;
   try{const a=ak.find(x=>x.npsn==s.npsn);if(a&&S.sb)await akunFx({aksi:'hapus',id:a.id});await db.del('jg_sekolah',s.npsn,'npsn');S.sk=S.sk.filter(x=>x.npsn!=s.npsn);toast('Sekolah dihapus.');route()}catch(x){toast(x.message)}});
  $('#im').onchange=async e=>{const f=e.target.files[0];if(!f)return;const R=parseCSV(await f.text());let ok=0,gg=0;for(const r of R){const[np,nm,jj,st,kc]=r.map(x=>(x||'').trim());if(!/^\d{8}$/.test(np)||!nm){gg++;continue}try{await db.save('jg_sekolah',{npsn:np,nama:nm.toUpperCase(),jenjang:['SMA','SMK','SLB'].includes((jj||'').toUpperCase())?jj.toUpperCase():null,status:/swasta/i.test(st)?'Swasta':/negeri/i.test(st)?'Negeri':null,kecamatan:kc||null},'npsn');ok++}catch(x){gg++}}
   await muatSK();toast(`${ok} sekolah disimpan${gg?`, ${gg} baris dilewati`:''}.`);route()};return}
 if(tab=='akunsek'){if(S.demo){tc.innerHTML=`<section class=card><p class=muted>Akun Admin Sekolah hanya bisa dikelola saat terhubung ke server (bukan mode demo).</p></section>`;return}
  const ak=(await db.list('jg_akun')).filter(a=>a.peran=='sekolah'),am=Object.fromEntries(ak.map(a=>[a.npsn,a])),belum=S.sk.filter(s=>!am[s.npsn]).length;
  tc.innerHTML=`<section class=card><div class=ch><h3>${ic('key')}Akun Admin Sekolah</h3><button id=all ${belum?'':'disabled'}>${ic('plus')}Buat Akun untuk ${belum} Sekolah</button></div><p class=muted style="font-size:13px;margin-bottom:10px">${ak.length} dari ${S.sk.length} sekolah sudah punya akun. Admin Sekolah masuk dengan <b>NPSN</b> dan <b>kata sandi</b>, dan hanya melihat data sekolahnya sendiri. Kata sandi hanya ditampilkan sekali setelah dibuat atau diganti, jadi segera cetak atau catat.</p>
  <div class=tw><table class=t><thead><tr><th>Sekolah</th><th>NPSN</th><th>Akun</th><th></th></tr></thead><tbody>${S.sk.map(s=>{const a=am[s.npsn];return`<tr><td>${esc(s.nama)}</td><td>${esc(s.npsn)}</td><td>${a?bd('SK Terbit').replace('SK Terbit','Aktif'):'<span class=muted>Belum ada</span>'}</td><td class=a>${a?`<button class="ghost sm" data-ps="${a.id}" data-n="${esc(s.nama)}" data-np="${s.npsn}">${ic('key')}Ganti Sandi</button> <button class="danger sm" data-hs="${a.id}" data-n="${esc(s.nama)}" aria-label="Hapus akun ${esc(s.nama)}">${ic('trash')}</button>`:`<button class=sm data-bs="${s.npsn}">${ic('plus')}Buat Akun</button>`}</td></tr>`}).join('')}</tbody></table></div></section>`;
  const tampil=(list,judul)=>modal(`${mh(judul)}<p class=muted style="margin-bottom:10px">Catat atau cetak sekarang. Kata sandi tidak bisa dilihat lagi setelah jendela ini ditutup.</p><div id=cetak><div class=tw><table class=t><thead><tr><th>Sekolah</th><th>NPSN</th><th>Kata Sandi</th></tr></thead><tbody>${list.map(a=>`<tr><td>${esc(a.nama)}</td><td><b>${esc(a.npsn)}</b></td><td><b style="font-family:monospace;font-size:15px">${esc(a.sandi)}</b></td></tr>`).join('')}</tbody></table></div></div><div class=mf><button class=ghost id=cp>${ic('file')}Salin</button><button class=ghost id=pc>${ic('print')}Cetak</button><button onclick="close_();route()">Selesai</button></div>`,'720px')||(()=>{
   $('#cp').onclick=()=>{navigator.clipboard?.writeText(list.map(a=>`${a.nama}\tNPSN ${a.npsn}\tSandi ${a.sandi}`).join('\n')).then(()=>toast('Disalin.'),()=>toast('Tidak bisa menyalin otomatis.'))};
   $('#pc').onclick=()=>{const w=open('','_blank');if(!w)return toast('Izinkan jendela pop-up untuk mencetak.');w.document.write(`<title>Akun JOUGURU</title><style>body{font:14px Arial;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px 8px;text-align:left}</style><h3>Akun Admin Sekolah JOUGURU</h3><p>Masuk di aplikasi JOUGURU, pilih "Admin Sekolah", isi NPSN dan kata sandi.</p>${$('#cetak').innerHTML}`);w.document.close();w.print()}})();
  $('#all').onclick=async()=>{if(!await ask(`Buat akun untuk ${belum} sekolah yang belum punya akun? Kata sandi dibuat acak dan ditampilkan sekali.`,'Buat akun','ok'))return;const b=$('#all');b.disabled=true;b.textContent='Membuat akun…';
   try{const r=await akunFx({aksi:'buat_semua'});if(r.gagal?.length)toast(r.gagal.length+' gagal: '+r.gagal[0]);r.akun?.length?tampil(r.akun,`${r.akun.length} Akun Sekolah Dibuat`):route()}catch(x){toast(x.message);route()}};
  $$('[data-bs]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{const pw=String(Math.floor(1e5+Math.random()*9e5)),r=await akunFx({aksi:'buat',npsn:b.dataset.bs,sandi:pw});tampil(r.akun,'Akun Sekolah Dibuat')}catch(x){toast(x.message);b.disabled=false}});
  $$('[data-ps]').forEach(b=>b.onclick=async()=>{if(!await ask(`Buat kata sandi baru untuk <b>${esc(b.dataset.n)}</b>? Kata sandi lama tidak berlaku lagi.`,'Buat sandi baru','ok'))return;try{const pw=String(Math.floor(1e5+Math.random()*9e5));await akunFx({aksi:'sandi',id:b.dataset.ps,sandi:pw});tampil([{nama:b.dataset.n,npsn:b.dataset.np,sandi:pw}],'Kata Sandi Baru')}catch(x){toast(x.message)}});
  $$('[data-hs]').forEach(b=>b.onclick=async()=>{if(!await ask(`Hapus akun <b>${esc(b.dataset.n)}</b>? Sekolah tidak bisa masuk sampai dibuatkan akun baru. Data usulan sekolah tetap ada.`,'Hapus akun'))return;try{await akunFx({aksi:'hapus',id:b.dataset.hs});toast('Akun dihapus.');route()}catch(x){toast(x.message)}});return}
 if(tab=='umum'){const F=[['telepon','Telepon Cabang Dinas','(0921) 312345'],['wa','Nomor WhatsApp layanan','08xxxxxxxxxx'],['kepala','Nama Kepala Cabang Dinas (tanda tangan laporan)',''],['nip','NIP Kepala Cabang Dinas','']];
  tc.innerHTML=`<section class=card style="max-width:640px"><div class=ch><h3>${ic('phone')}Kontak &amp; Tanda Tangan</h3></div><form id=fu2>${F.map(([k,l,p])=>`<label for="u_${k}">${l}</label><input id="u_${k}" value="${esc(S.set[k])}" placeholder="${p}">`).join('')}<div class=mf><button>${ic('check')}Simpan</button></div></form></section>`;
  $('#fu2').onsubmit=async e=>{e.preventDefault();try{for(const[k]of F){const v=$('#u_'+k).value.trim();await db.save('jg_pengaturan',{kunci:k,nilai:v},'kunci');S.set[k]=v}toast('Pengaturan tersimpan.');$('#ft').innerHTML=ic('phone')+esc(S.set.telepon||'')}catch(x){toast(x.message)}}}}
async function akunFx(b){const{data,error}=await S.sb.functions.invoke('jg-akun',{body:b});if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(e){}throw new Error(m)}if(data?.error)throw new Error(data.error);return data}

// ---------- data contoh (mode demo) ----------
function seed(){if(localStorage.jgd_v==7)return;const now=Date.now(),iso=d=>new Date(now-d*864e5).toISOString(),SK=[['60200723','SMA NEGERI 1 KOTA TERNATE','SMA','Negeri'],['60200722','SMA NEGERI 2 KOTA TERNATE','SMA','Negeri'],['60200721','SMA NEGERI 3 KOTA TERNATE','SMA','Negeri'],['60200780','SMK NEGERI 1 KOTA TERNATE','SMK','Negeri'],['60200779','SMK NEGERI 2 KOTA TERNATE','SMK','Negeri'],['60203523','SLB NEGERI SASA KOTA TERNATE','SLB','Negeri']];
 SV('jg_sekolah',[{npsn:CD,nama:'CABANG DINAS PENDIDIKAN KOTA TERNATE',status:'Negeri',tipe:'cabdin',created_at:iso(90)},...SK.map(([npsn,nama,jenjang,status])=>({npsn,nama,jenjang,status,tipe:'sekolah',created_at:iso(90)}))]);
 const NM=['Hasanuddin Umar, S.Pd','Nurlaila Abdullah, S.Pd','Rahmat Hidayat, S.Pd., M.Pd','Siti Rahma Djafar, S.Pd','Fahri Tuanany, S.Kom','Marlina Kader, S.Pd','Ahmad Rizal, S.Pd','Yuliana Hamid, S.E','Ikbal Soamole, S.Pd','Fitriani Lating, S.Pd','Abdul Gani, S.Pd','Wahyuni Saleh, A.Md'],pg=[];
 [['Hamdan Kasim, S.Sos','III/d','Analis Kepegawaian'],['Sri Wahyuni Arsad, S.E','III/c','Pengelola Keuangan'],['Muhammad Fadli, S.Kom','III/b','Pranata Komputer'],['Rosmini Ibrahim','II/d','Pengadministrasi Umum']].forEach(([n,g,jb],i)=>pg.push({id:uid(),npsn:CD,nama:n,nip:`19${82+i}0${3+i}152010011${String(200+i)}`,jenis:'Staf Cabang Dinas',status:'PNS',pangkat:g,jabatan:jb,created_at:iso(80)}));
 SK.forEach(([np],si)=>NM.forEach((n,i)=>{if((i+si)%3==2)return;pg.push({id:uid(),npsn:np,nama:n,nip:`19${78+i%15}0${1+i%9}1${2+si}200${5+i%4}01${String(1000+i*37+si).slice(-3)}`,jenis:i%4==3?'Tendik':'Guru',status:i%3==1?'PPPK':'PNS',pangkat:PG[4+(i%7)],jabatan:i%4==3?'Staf Tata Usaha':'Guru Ahli '+['Pertama','Muda','Madya'][i%3],created_at:iso(80)})}));SV('jg_pegawai',pg);
 const us=[],bk=[],rw=[],SS=['Diajukan','Diverifikasi','Perlu Perbaikan','Diproses','SK Terbit','Ditolak','SK Terbit','Diajukan'];
 [...pg.filter(p=>p.npsn==CD).slice(0,3),...pg.filter((p,i)=>p.npsn!=CD&&i%2==0).slice(0,26)].forEach((p,i)=>{const k=JK[i%5],st=i<2&&p.npsn=='60200723'?'Draf':SS[i%SS.length],d=5+i*6,u={id:uid(),npsn:p.npsn,jenis:J[k].n,pegawai_id:p.id,nama:p.nama,nip:p.nip,detail:{pangkat:p.pangkat,jabatan:p.jabatan,...(k=='kgb'?{status_kep:p.status,tmt_lama:'2023-04-01',gaji_lama:'3880400',tmt_baru:'2025-04-01',mkg:'14 tahun 0 bulan'}:k=='pangkat'?{jenis_kp:p.jenis=='Guru'?'Jabatan Fungsional Guru':'Reguler (PNS Non Guru)',penyesuaian:'Tidak',pangkat_lama:p.pangkat,pangkat_baru:PG[PG.indexOf(p.pangkat)+1]||p.pangkat,tmt_baru:'2025-10-01'}:k=='pensiun'?{jenis_pensiun:'Batas Usia Pensiun (BUP)',tmt_pensiun:'2026-03-01'}:k=='cuti'?{jenis_cuti:'Cuti Tahunan',mulai:'2025-12-15',selesai:'2025-12-24',alasan:'Keperluan keluarga'}:{tujuan:'SMA NEGERI 5 KOTA TERNATE',alasan:'Mengikuti tempat tinggal keluarga'})},status:st,catatan:st=='Perlu Perbaikan'?'SKP tahun terakhir belum ditandatangani pejabat penilai. Mohon unggah ulang.':st=='Ditolak'?'Masa kerja belum memenuhi syarat.':null,no_sk:st=='SK Terbit'?`800/${120+i}/CD-TTE/2025`:null,tgl_sk:st=='SK Terbit'?iso(d-3).slice(0,10):null,sk_path:st=='SK Terbit'?`sk/${p.npsn}/x/contoh-sk.pdf`:null,sk_nama:st=='SK Terbit'?'SK-contoh.pdf':null,diajukan_at:st=='Draf'?null:iso(d),created_at:iso(d+1),updated_at:iso(d-2)};us.push(u);
  if(!(st=='Draf'&&i%2))bk.push({id:uid(),usulan_id:u.id,npsn:u.npsn,syarat:GAB,nama_file:`${J[k].n.replace(/\W+/g,'_')}_${p.nama.split(',')[0].replace(/\W+/g,'_')}_gabungan.pdf`,path:`berkas/${u.npsn}/${u.id}/contoh.pdf`,ukuran:2400000+i*91000,created_at:iso(d+1)});
  rw.push({id:uid(),usulan_id:u.id,npsn:u.npsn,status:'Draf',catatan:'Usulan dibuat',oleh:u.npsn==CD?'Admin JOUGURU':'Admin '+(SK.find(s=>s[0]==u.npsn)||[])[1],created_at:iso(d+1)});
  if(st!='Draf')rw.push({id:uid(),usulan_id:u.id,npsn:u.npsn,status:'Diajukan',catatan:'Usulan diajukan ke Cabang Dinas',oleh:u.npsn==CD?'Admin JOUGURU':'Admin '+(SK.find(s=>s[0]==u.npsn)||[])[1],created_at:iso(d)});
  if(!['Draf','Diajukan'].includes(st))rw.push({id:uid(),usulan_id:u.id,npsn:u.npsn,status:st,catatan:u.catatan||(st=='SK Terbit'?'SK No. '+u.no_sk:null),oleh:'Admin JOUGURU',created_at:iso(d-2)})});
 us.filter(u=>u.npsn=='60200723'&&['Diajukan','Diverifikasi','Diproses'].includes(u.status)).slice(0,2).forEach((u,i)=>{Object.assign(u,{status:'SK Terbit',no_sk:`800/${300+i}/CD-TTE/2026`,tgl_sk:iso(2).slice(0,10),sk_path:`sk/${u.npsn}/${u.id}/contoh-sk.pdf`,sk_nama:'SK-contoh.pdf'});rw.push({id:uid(),usulan_id:u.id,npsn:u.npsn,status:'SK Terbit',catatan:'SK No. '+u.no_sk,oleh:'Admin JOUGURU',created_at:iso(2)})});
 SV('jg_usulan',us);SV('jg_berkas',bk);SV('jg_riwayat',rw);
 SV('jg_pengumuman',[{id:uid(),judul:'Jadwal Verifikasi Berkas KGB Periode Desember',isi:'Verifikasi berkas KGB periode Desember dilaksanakan setiap Senin dan Kamis. Pastikan semua berkas wajib sudah diunggah.',kategori:'KGB',tanggal:iso(3).slice(0,10),created_at:iso(3)},{id:uid(),judul:'Instruksi: Pengajuan Cuti Melalui Aplikasi JOUGURU',isi:'Mulai bulan ini seluruh pengajuan cuti guru dan tenaga kependidikan SMA, SMK, dan SLB dilakukan melalui JOUGURU.',kategori:'Cuti',tanggal:iso(4).slice(0,10),created_at:iso(4)},{id:uid(),judul:'Sosialisasi Aplikasi JOUGURU untuk Operator Sekolah',isi:'Seluruh operator sekolah diharapkan hadir membawa laptop.',kategori:'Umum',tanggal:iso(8).slice(0,10),created_at:iso(8)}]);
 const ad=n=>ymd(new Date(now+n*864e5));SV('jg_agenda',[{id:uid(),judul:'Rapat Koordinasi Pendidikan',tanggal:ad(1),waktu:'08.00 – 12.00',lokasi:'Aula Cabang Dinas',created_at:iso(5)},{id:uid(),judul:'Sosialisasi Aplikasi JOUGURU',tanggal:ad(2),waktu:'09.00 – 11.30',lokasi:'Ruang Rapat',created_at:iso(5)},{id:uid(),judul:'Penyerahan SK Pensiun',tanggal:ad(6),waktu:'10.00 – 12.00',lokasi:'Cabang Dinas',created_at:iso(5)}]);
 SV('jg_pengaturan',[{kunci:'telepon',nilai:'(0921) 312345'},{kunci:'wa',nilai:''},{kunci:'kepala',nilai:'Kepala Cabang Dinas'},{kunci:'nip',nilai:'-'}]);localStorage.jgd_v=7}

// ---------- mulai ----------
addEventListener('DOMContentLoaded',async()=>{
 $('#burger').onclick=()=>document.body.classList.toggle('nav');$('#scrim').onclick=()=>document.body.classList.remove('nav');
 $('#bell').onclick=()=>location.hash='notifikasi';$('#chip').onclick=()=>location.hash='pengaturan';
 $('#mw').onclick=e=>{if(e.target.id=='mw')close_()};addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#mw').classList.contains('on'))close_()});
 initLogin();
 if(window.supabase){S.sb=window.supabase.createClient(SB_URL,SB_KEY);try{const{data}=await S.sb.auth.getSession();if(data.session&&await sesi(data.session.user))return mulai()}catch(e){}}
 else $('#lhint').innerHTML='Server tidak dapat dihubungi. Mode demo tetap bisa dipakai dengan kata sandi <b>1234</b>.';
});

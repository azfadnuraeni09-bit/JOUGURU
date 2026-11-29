-- ===== JOUGURU: Jaringan Online Urusan Guru dan Tata Usaha =====
-- Semua tabel berawalan jg_ (terpisah dari tabel TALAGA lama di proyek yang sama).

create table if not exists public.jg_sekolah(npsn text primary key check (npsn ~ '^\d{8}$'),nama text not null,jenjang text check (jenjang in ('SMA','SMK','SLB')),status text check (status in ('Negeri','Swasta')),kecamatan text,created_at timestamptz default now());
create table if not exists public.jg_akun(id uuid primary key references auth.users(id) on delete cascade,peran text not null check (peran in ('admin','sekolah')),npsn text references public.jg_sekolah(npsn) on update cascade on delete cascade,nama text,created_at timestamptz default now(),check (peran='admin' or npsn is not null));
create unique index if not exists jg_akun_npsn on public.jg_akun(npsn) where peran='sekolah';
create table if not exists public.jg_pegawai(id uuid primary key default gen_random_uuid(),npsn text not null references public.jg_sekolah(npsn) on update cascade on delete cascade,nama text not null,nip text,jenis text check (jenis in ('Guru','Tendik')),status text check (status in ('PNS','PPPK')),pangkat text,jabatan text,tmt_cpns date,tgl_lahir date,no_hp text,created_at timestamptz default now());
create table if not exists public.jg_usulan(id uuid primary key default gen_random_uuid(),npsn text not null references public.jg_sekolah(npsn) on update cascade on delete cascade,jenis text not null check (jenis in ('KGB','Kenaikan Pangkat','Pensiun','Cuti','Mutasi')),pegawai_id uuid references public.jg_pegawai(id) on delete set null,nama text not null,nip text,detail jsonb default '{}'::jsonb,status text not null default 'Draf' check (status in ('Draf','Diajukan','Diverifikasi','Perlu Perbaikan','Diproses','SK Terbit','Ditolak')),catatan text,no_sk text,tgl_sk date,sk_path text,sk_nama text,diajukan_at timestamptz,created_at timestamptz default now(),updated_at timestamptz default now());
create table if not exists public.jg_berkas(id uuid primary key default gen_random_uuid(),usulan_id uuid not null references public.jg_usulan(id) on delete cascade,npsn text not null,syarat text not null,nama_file text,path text not null,ukuran int,created_at timestamptz default now());
create table if not exists public.jg_riwayat(id uuid primary key default gen_random_uuid(),usulan_id uuid not null references public.jg_usulan(id) on delete cascade,npsn text not null,status text,catatan text,oleh text,created_at timestamptz default now());
create table if not exists public.jg_pengumuman(id uuid primary key default gen_random_uuid(),judul text not null,isi text,kategori text,tanggal date default current_date,created_at timestamptz default now());
create table if not exists public.jg_agenda(id uuid primary key default gen_random_uuid(),judul text not null,tanggal date not null,waktu text,lokasi text,created_at timestamptz default now());
create table if not exists public.jg_pengaturan(kunci text primary key,nilai text);

create or replace function public.jg_peran() returns text language sql stable security definer set search_path to 'public' as $f$ select peran from public.jg_akun where id=auth.uid() $f$;
create or replace function public.jg_npsn() returns text language sql stable security definer set search_path to 'public' as $f$ select npsn from public.jg_akun where id=auth.uid() $f$;
revoke execute on function public.jg_peran(), public.jg_npsn() from anon;

-- status yang boleh diubah sekolah: hanya selama Draf / Perlu Perbaikan
create or replace function public.jg_usulan_guard() returns trigger language plpgsql security definer set search_path to 'public' as $f$
begin
  if tg_op='DELETE' then
    if public.jg_peran()='sekolah' and old.status<>'Draf' then raise exception 'Hanya draf yang bisa dihapus sekolah.'; end if;
    return old;
  end if;
  new.updated_at := now();
  if public.jg_peran()='sekolah' then
    if tg_op='UPDATE' and old.status not in ('Draf','Perlu Perbaikan') then raise exception 'Usulan sedang diproses dan tidak bisa diubah sekolah.'; end if;
    if new.status not in ('Draf','Diajukan') then raise exception 'Sekolah hanya bisa menyimpan draf atau mengajukan.'; end if;
    if tg_op='UPDATE' then new.no_sk:=old.no_sk; new.tgl_sk:=old.tgl_sk; new.sk_path:=old.sk_path; new.sk_nama:=old.sk_nama; new.catatan:=old.catatan; else new.no_sk:=null; new.tgl_sk:=null; new.sk_path:=null; new.sk_nama:=null; new.catatan:=null; end if;
  end if;
  if new.status='Diajukan' and (tg_op='INSERT' or old.status is distinct from 'Diajukan') then new.diajukan_at:=now(); end if;
  return new;
end $f$;
drop trigger if exists jg_usulan_guard on public.jg_usulan;
create trigger jg_usulan_guard before insert or update or delete on public.jg_usulan for each row execute function public.jg_usulan_guard();

do $$ declare t text; begin
 foreach t in array array['jg_sekolah','jg_akun','jg_pegawai','jg_usulan','jg_berkas','jg_riwayat','jg_pengumuman','jg_agenda','jg_pengaturan'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('drop policy if exists "baca" on public.%I',t);
  execute format('drop policy if exists "tulis" on public.%I',t);
  execute format('drop policy if exists "admin" on public.%I',t);
  execute format('drop policy if exists "sekolah" on public.%I',t);
 end loop;
 -- data umum: semua akun JOUGURU membaca, admin menulis
 foreach t in array array['jg_sekolah','jg_pengumuman','jg_agenda','jg_pengaturan'] loop
  execute format('create policy "baca" on public.%I for select to authenticated using(public.jg_peran() is not null)',t);
  execute format('create policy "admin" on public.%I for all to authenticated using(public.jg_peran()=''admin'') with check(public.jg_peran()=''admin'')',t);
 end loop;
 -- data per sekolah: admin semua, sekolah hanya NPSN-nya
 foreach t in array array['jg_pegawai','jg_usulan','jg_berkas','jg_riwayat'] loop
  execute format('create policy "admin" on public.%I for all to authenticated using(public.jg_peran()=''admin'') with check(public.jg_peran()=''admin'')',t);
 end loop;
end $$;
create policy "sekolah" on public.jg_pegawai for all to authenticated using(public.jg_peran()='sekolah' and npsn=public.jg_npsn()) with check(public.jg_peran()='sekolah' and npsn=public.jg_npsn());
create policy "sekolah" on public.jg_usulan for all to authenticated using(public.jg_peran()='sekolah' and npsn=public.jg_npsn()) with check(public.jg_peran()='sekolah' and npsn=public.jg_npsn());
create policy "sekolah" on public.jg_berkas for all to authenticated
  using(public.jg_peran()='sekolah' and npsn=public.jg_npsn())
  with check(public.jg_peran()='sekolah' and npsn=public.jg_npsn() and exists(select 1 from public.jg_usulan u where u.id=usulan_id and u.npsn=public.jg_npsn() and u.status in ('Draf','Perlu Perbaikan')));
create policy "sekolah_baca" on public.jg_riwayat for select to authenticated using(public.jg_peran()='sekolah' and npsn=public.jg_npsn());
create policy "sekolah_tambah" on public.jg_riwayat for insert to authenticated with check(public.jg_peran()='sekolah' and npsn=public.jg_npsn());
create policy "baca" on public.jg_akun for select to authenticated using(id=auth.uid() or public.jg_peran()='admin');
create policy "admin" on public.jg_akun for all to authenticated using(public.jg_peran()='admin') with check(public.jg_peran()='admin');

-- penyimpanan berkas & SK (privat): berkas/{npsn}/... dan sk/{npsn}/...
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('jouguru','jouguru',false,20971520,array['application/pdf','image/jpeg','image/png'])
on conflict (id) do update set public=false,file_size_limit=20971520,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "jg_baca" on storage.objects;
drop policy if exists "jg_unggah" on storage.objects;
drop policy if exists "jg_hapus" on storage.objects;
drop policy if exists "jg_ubah" on storage.objects;
create policy "jg_baca" on storage.objects for select to authenticated using(bucket_id='jouguru' and (public.jg_peran()='admin' or (public.jg_peran()='sekolah' and (storage.foldername(name))[2]=public.jg_npsn())));
create policy "jg_unggah" on storage.objects for insert to authenticated with check(bucket_id='jouguru' and (public.jg_peran()='admin' or (public.jg_peran()='sekolah' and (storage.foldername(name))[1]='berkas' and (storage.foldername(name))[2]=public.jg_npsn())));
create policy "jg_hapus" on storage.objects for delete to authenticated using(bucket_id='jouguru' and (public.jg_peran()='admin' or (public.jg_peran()='sekolah' and (storage.foldername(name))[1]='berkas' and (storage.foldername(name))[2]=public.jg_npsn())));
create policy "jg_ubah" on storage.objects for update to authenticated using(bucket_id='jouguru' and public.jg_peran()='admin') with check(bucket_id='jouguru' and public.jg_peran()='admin');

-- data awal: sekolah yang NPSN-nya terverifikasi di Data Referensi Kemendikdasmen
insert into public.jg_sekolah(npsn,nama,jenjang,status) values
('60200723','SMA NEGERI 1 KOTA TERNATE','SMA','Negeri'),('60200722','SMA NEGERI 2 KOTA TERNATE','SMA','Negeri'),('60200721','SMA NEGERI 3 KOTA TERNATE','SMA','Negeri'),('60200720','SMA NEGERI 4 KOTA TERNATE','SMA','Negeri'),('60200796','SMA NEGERI 5 KOTA TERNATE','SMA','Negeri'),('60200783','SMA NEGERI 6 KOTA TERNATE','SMA','Negeri'),('60200782','SMA NEGERI 7 KOTA TERNATE','SMA','Negeri'),('60202317','SMA NEGERI 8 KOTA TERNATE','SMA','Negeri'),('60202502','SMA NEGERI 9 KOTA TERNATE','SMA','Negeri'),('60200727','SMA NEGERI 10 KOTA TERNATE','SMA','Negeri'),('60202499','SMA NEGERI 11 KOTA TERNATE','SMA','Negeri'),
('60200709','SMAS ISLAM KOTA TERNATE','SMA','Swasta'),('60200728','SMAS MUHAMMADIYAH KOTA TERNATE','SMA','Swasta'),('60200711','SMAS AL KHAIRAAT KOTA TERNATE','SMA','Swasta'),('60203607','SMAS IT ALBINA KOTA TERNATE','SMA','Swasta'),('60203813','SMAS AL IRSYAD KOTA TERNATE','SMA','Swasta'),
('60200780','SMK NEGERI 1 KOTA TERNATE','SMK','Negeri'),('60200779','SMK NEGERI 2 KOTA TERNATE','SMK','Negeri'),('60200778','SMK NEGERI 3 KOTA TERNATE','SMK','Negeri'),('60200776','SMK NEGERI 4 KOTA TERNATE','SMK','Negeri'),('60200784','SMK NEGERI 5 KOTA TERNATE','SMK','Negeri'),
('60200775','SMKS PUTRA BAHARI TERNATE','SMK','Swasta'),('69786504','SMKS NUKILA KOTA TERNATE','SMK','Swasta'),('60202338','SMKS PEMBANGUNAN KOTA TERNATE','SMK','Swasta'),('60203653','SMKS BINA INFORMATIKA','SMK','Swasta'),
('60200724','SMALB YPAC TERNATE','SLB','Swasta'),('60203523','SLB NEGERI SASA KOTA TERNATE','SLB','Negeri')
on conflict (npsn) do nothing;
insert into public.jg_pengaturan(kunci,nilai) values('wa',''),('telepon','(0921) 312345'),('kepala','Kepala Cabang Dinas'),('nip','-') on conflict do nothing;

-- ===== Cabang Dinas sebagai asal usulan + jenis pegawai Staf Cabang Dinas =====
alter table public.jg_sekolah add column if not exists tipe text not null default 'sekolah';
alter table public.jg_sekolah drop constraint if exists jg_sekolah_tipe_check;
alter table public.jg_sekolah add constraint jg_sekolah_tipe_check check (tipe in ('sekolah','cabdin'));
insert into public.jg_sekolah(npsn,nama,status,tipe) values('00000000','CABANG DINAS PENDIDIKAN KOTA TERNATE','Negeri','cabdin')
 on conflict (npsn) do update set tipe='cabdin',nama=excluded.nama;
alter table public.jg_pegawai drop constraint if exists jg_pegawai_jenis_check;
alter table public.jg_pegawai add constraint jg_pegawai_jenis_check check (jenis in ('Guru','Tendik','Staf Cabang Dinas'));

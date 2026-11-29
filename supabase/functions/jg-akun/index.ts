// JOUGURU: kelola akun Admin Sekolah (hanya Admin JOUGURU).
// Aksi: buat {npsn, sandi} · buat_semua {} · sandi {id, sandi} · hapus {id}
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const J = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const surel = (npsn: string) => `azfadnuraeni09+jg${npsn}@gmail.com`;
const acak = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const A = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
    const tok = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: { user }, error: ue } = await A.auth.getUser(tok);
    if (ue || !user) return J({ error: "Sesi tidak valid. Silakan masuk ulang." }, 401);
    const { data: me } = await A.from("jg_akun").select("peran").eq("id", user.id).maybeSingle();
    if (me?.peran !== "admin") return J({ error: "Hanya Admin JOUGURU yang boleh mengelola akun sekolah." }, 403);

    const b = await req.json().catch(() => ({}));
    const buat = async (npsn: string, sandi: string) => {
      const { data: s } = await A.from("jg_sekolah").select("nama,tipe").eq("npsn", npsn).maybeSingle();
      if (!s) return { error: "NPSN " + npsn + " belum ada di daftar sekolah." };
      if (s.tipe === "cabdin") return { error: "Cabang Dinas tidak memakai akun sekolah." };
      const { data: ada } = await A.from("jg_akun").select("id").eq("peran", "sekolah").eq("npsn", npsn).maybeSingle();
      if (ada) return { error: s.nama + " sudah punya akun." };
      const nama = "Admin " + s.nama;
      let { data: u, error } = await A.auth.admin.createUser({ email: surel(npsn), password: sandi, email_confirm: true, user_metadata: { nama } });
      if (error && /already|registered|exists/i.test(error.message)) {
        // akun auth lama tanpa data JOUGURU: pakai ulang dengan sandi baru
        const { data: l } = await A.auth.admin.listUsers({ page: 1, perPage: 1000 });
        const old = l?.users.find((x) => x.email === surel(npsn));
        if (old) { await A.auth.admin.updateUserById(old.id, { password: sandi }); u = { user: old } as typeof u; error = null; }
      }
      if (error || !u?.user) return { error: "Gagal membuat akun " + s.nama + ": " + (error?.message || "") };
      const { error: pe } = await A.from("jg_akun").upsert({ id: u.user.id, peran: "sekolah", npsn, nama });
      if (pe) return { error: "Gagal menyimpan akun " + s.nama + ": " + pe.message };
      return { npsn, nama: s.nama, sandi };
    };
    const cek = async () => {
      const { data } = await A.from("jg_akun").select("id").eq("id", String(b.id || "")).eq("peran", "sekolah").maybeSingle();
      return data;
    };

    if (b.aksi === "buat") {
      const npsn = String(b.npsn || "").trim(), sandi = String(b.sandi || "");
      if (!/^\d{8}$/.test(npsn)) return J({ error: "NPSN harus 8 angka." }, 400);
      if (sandi.length < 6) return J({ error: "Kata sandi minimal 6 karakter." }, 400);
      const r = await buat(npsn, sandi);
      return r.error ? J(r, 400) : J({ ok: true, akun: [r] });
    }
    if (b.aksi === "buat_semua") {
      const { data: sk } = await A.from("jg_sekolah").select("npsn").eq("tipe", "sekolah").order("nama");
      const { data: ak } = await A.from("jg_akun").select("npsn").eq("peran", "sekolah");
      const punya = new Set((ak || []).map((x) => x.npsn));
      const akun = [], gagal = [];
      for (const s of sk || []) {
        if (punya.has(s.npsn)) continue;
        const r = await buat(s.npsn, acak());
        r.error ? gagal.push(r.error) : akun.push(r);
      }
      return J({ ok: true, akun, gagal });
    }
    if (b.aksi === "sandi") {
      const sandi = String(b.sandi || "");
      if (sandi.length < 6) return J({ error: "Kata sandi minimal 6 karakter." }, 400);
      if (!(await cek())) return J({ error: "Akun sekolah tidak ditemukan." }, 404);
      const { error } = await A.auth.admin.updateUserById(String(b.id), { password: sandi });
      return error ? J({ error: "Gagal mengganti sandi: " + error.message }, 400) : J({ ok: true });
    }
    if (b.aksi === "hapus") {
      if (!(await cek())) return J({ error: "Akun sekolah tidak ditemukan." }, 404);
      const { error } = await A.auth.admin.deleteUser(String(b.id));
      return error ? J({ error: "Gagal menghapus akun: " + error.message }, 400) : J({ ok: true });
    }
    return J({ error: "Aksi tidak dikenal." }, 400);
  } catch (e) {
    return J({ error: String((e as Error)?.message || e) }, 500);
  }
});

# fsdioOS 98 — panduan maintainer

Ringkasan teknis untuk siapa pun (manusia atau agen) yang akan mengubah situs ini. Dokumen ini menjelaskan **cara kerja** dan **batasan** proyek, bukan memasarkan hasilnya.

---

## 1. Apa ini

Portofolio pribadi Rahmat Sunjani yang dibungkus sebagai sistem operasi desktop klasik:

- boot screen → desktop → jendela aplikasi → taskbar → shut down;
- lima halaman: Home, Roadmap, Projects, Learning Log, About;
- tiga tema: Windows 98, Mac OS Classic, Y2K Chrome;
- dua bahasa antarmuka: Inggris dan Indonesia;
- guestbook lokal, penghitung pengunjung dekoratif, dialog About OS, dialog shortcut.

Isi tetap jujur: status roadmap hanya `completed`, `in-progress`, dan `planned`.

---

## 2. Batasan keras

| Aturan | Konsekuensi |
| --- | --- |
| Tanpa framework | Jangan tambahkan React/Vue/Svelte/Tailwind/Bootstrap. |
| Tanpa build step | Tidak ada bundler, transpiler, npm script, atau `package.json` di repo. |
| Tanpa backend | Tidak ada API, database, autentikasi, atau server-side rendering. |
| Tanpa gambar raster | Ikon, kontrol, dan favicon semuanya SVG buatan tangan. |
| Tanpa dependensi runtime | Tidak ada CDN, ikon font, analytics, atau font eksternal. |
| GitHub Pages | Semua tautan relatif; harus jalan di `https://fsdio.github.io/`. |
| Status jujur | `completed` hanya kalau ada kode yang benar-benar berjalan. |

Pengecualian aset biner: dua berkas font piksel berlisensi di `assets/fonts/`.

---

## 3. Struktur file

```
index.html / roadmap.html / projects.html / learning.html / about.html
css/style.css
js/data.js          konten + metadata OS
js/i18n.js          en + id, termasuk seluruh label shell
js/components.js    fungsi render murni -> string HTML
js/shell.js         runtime desktop: window, menu, tema, dialog, guestbook
js/app.js           bootstrap, deteksi halaman, bahasa, mount
js/pages/*.js       mount tipis per halaman; roadmap mengatur tab + hash
assets/fonts/       MS Sans Serif (woff2) + lisensi
assets/images/      favicon.svg
.github/workflows/deploy.yml
```

Setiap HTML memuat `css/style.css`, markup shell kosong (`#boot`, `.os > #desktop`, `#taskbar-slot`, `#shutdown-root`), lalu `js/app.js` dan `js/pages/<halaman>.js`. Jangan menaruh konten halaman langsung di HTML.

---

## 4. Alur render

```
HTML
  └─ js/pages/<page>.js  →  app.mountPage(page, render)
       └─ app.js          →  set bahasa, panggil renderer
            ├─ components.js  →  renderHome / renderRoadmapPage / ...
            ├─ data.js        →  sumber konten
            ├─ i18n.js        →  t(key, vars)
            └─ shell.js       →  window manager + taskbar + dialog + menu
```

Prinsip:

1. `components.js` **tidak boleh** menyentuh DOM, event listener, atau state.
2. `shell.js` memiliki state OS dan event delegation; jangan menaruh konten di sana.
3. `app.js` mengatur halaman aktif dan bahasa.
4. Render ulang halaman = ganti isi `#main`, lalu `refreshShell()`.

State shell ada di satu objek: `page`, `lang`, `theme`, `crt`, `minimized`, `maximized`, `closed`, `geometry`, `openMenu`, `startOpen`, `dialog`, `booted`, `counter`.

---

## 5. Design system

Token ada di `:root` (`css/style.css`):

- `--font-ui`: MS Sans Serif → Tahoma → sans-serif (11px)
- `--font-body`: Verdana (13px)
- `--font-mono`: Lucida Console
- `--face` `#c0c0c0`, `--face-light`, `--face-mid`, `--doc-bg` putih
- `--bevel-out`, `--bevel-in`, `--bevel-field`, `--bevel-window` (empat inset shadow)
- `--titlebar-bg`, `--select-bg`, `--link`, `--highlight`
- `--taskbar-height`, `--titlebar-height`, `--z-*`

Aturan:

- Selalu pakai token, jangan hard-code warna di komponen.
- Tombol aktif memakai `--bevel-in`; kontrol pasif `--bevel-out`.
- Win98/Y2K bersudut kotak; tema Mac mengubah radius lewat token.
- Ikon 16×16 SVG, `shape-rendering="crispEdges"` bila perlu.
- Jangan menambah bayangan lembut modern; bayangan di sini keras dan 1–4px.

Tema diterapkan sebagai `data-theme` pada `<html>`; CRT lewat `data-crt`.

---

## 6. Halaman dan data

Semua konten di `js/data.js`:

- `DATA.site` — brand, edition, version, build, updated, copyright, key storage, batas guestbook.
- `DATA.desktopIcons` — ikon desktop (7).
- `DATA.profile` — nama, peran, bio, fokus, misi, tautan.
- `DATA.roadmap.springBoot` — 10 kategori, 71 topik; `DATA.roadmap.svelte` — 2 kategori.
- `DATA.projects`, `DATA.personalRepos`, `DATA.openSourceContributions`.
- `DATA.learningLog` — entri terbaru lebih dulu.

Saat menambah konten:

1. Tambahkan objek dengan `id` unik dan `status` yang benar.
2. Jangan menulis HTML di `data.js`.
3. Perbarui `DATA.site.build` dan `DATA.site.updated` bila perlu.
4. Cek halaman About: statistik dihitung dari data, bukan diketik manual.

---

## 7. i18n

`js/i18n.js` berisi dua pohon dengan bentuk identik: `en` dan `id`.

- Namespace: `nav`, `lang`, `status`, `hero`, `marquee`, `mission`, `tech`, `recent`, `featured`, `roadmap`, `project`, `learning`, `about`, `footer`, `os`.
- Gunakan `t('key', { count, page, theme, build })`.
- Jangan menaruh HTML di string terjemahan.
- Setiap key baru wajib ada di **kedua** bahasa pada commit yang sama.
- Nama halaman di shell memakai `nav.<page>`; label status memakai `status.<status>`.
- Konten yang ditulis di `data.js` tetap bahasa Inggris; hanya chrome/UI yang diterjemahkan.

Pemeriksaan cepat:

```bash
node --check js/i18n.js
# bandingkan jumlah key en vs id secara manual atau dengan skrip kecil
```

---

## 8. Perilaku shell

- **Window**: drag title bar, resize dari grip, minimize/maximize/close, reopen dari taskbar, ikon desktop, atau hint "Window closed".
- **Menu**: File, Edit, View, Go, Help; mendukung panah atas/bawah, Escape, checkmark `menuitemradio`, dan fokus kembali.
- **Start menu**: grup Programs/Documents/Settings, bahasa, tema, CRT, shut down; item halaman aktif ditandai.
- **Dialog**: `role="dialog"`, `aria-modal`, focus trap, `inert` untuk latar, Escape menutup, fokus dikembalikan.
- **Toast**: live region sopan untuk perubahan bahasa/tema/CRT/guestbook.
- **Boot**: hanya sekali per tab (`sessionStorage['fsdio-boot']`), bisa dilewati klik/tap/tombol.
- **Shutdown**: layar mati + restart/back to desktop.
- **Shortcut**: `Alt+1…5`, `Alt+L`, `Alt+T`, `Alt+H`, `Alt+M`, `Alt+X`, `Escape`.
- **Mobile**: jendela full-screen, kontrol maximize disembunyikan, ikon desktop muncul saat jendela di-minimize/ditutup.

Storage (semua akses dibungkus try/catch):

| Key | Media | Isi |
| --- | --- | --- |
| `fsdio-lang` | localStorage | `en` / `id` |
| `fsdio-theme` | localStorage | `win98` / `mac` / `y2k` |
| `fsdio-crt` | localStorage | `on` / `off` |
| `fsdio-visitors` | localStorage | angka counter |
| `fsdio-visited` | sessionStorage | penanda sesi |
| `fsdio-guestbook` | localStorage | array entri |
| `fsdio-boot` | sessionStorage | boot sudah dilihat |

Jangan menambah key baru tanpa alasan dan tanpa dokumentasi di README.

---

## 9. Guestbook

- Lokal per browser; tidak ada server.
- Nama dan pesan wajib; pesan maksimal 280 karakter; maksimal 30 entri.
- Validasi memberi `aria-invalid` pada field dan pesan lewat `role="alert"`.
- Entri disimpan sebagai `{ name, message, date }`; tanggal diformat sesuai locale.
- Jangan mengirim data ini ke mana pun.

---

## 10. Aksesibilitas

Yang sudah ada dan harus dipertahankan:

- skip link ke konten;
- fokus terlihat (dotted) di kontrol;
- dialog dengan focus trap + pengembalian fokus;
- menu dengan role dan `aria-checked`;
- `aria-current="page"` untuk halaman aktif;
- form dengan label, `aria-describedby`, `aria-invalid`;
- status memakai ikon + teks + warna;
- `prefers-reduced-motion` mematikan marquee/animasi masuk;
- fallback `<noscript>` dengan tautan penting.

Saat mengubah markup, jangan menghapus atribut ARIA atau membuat kontrol non-semantik.

---

## 11. Responsif

Breakpoint: **980px**, **860px**, **760px**, **420px**.

- 980: kolom dokumen mulai menumpuk.
- 860: jendela menyempit, ikon 84px.
- 760: jendela full-screen, jarak menu bar dirapatkan, taskbar diringkas, maximize disembunyikan.
- 420: padding lebih rapat, badge dan footer menumpuk.

Uji minimal 390×844, 820×1180, 1024×768, dan 1440×900. Tidak boleh ada scroll horizontal.

---

## 12. Deployment

- Host: GitHub Pages, branch `main`, root repo.
- Workflow: `.github/workflows/deploy.yml` mengunggah seluruh repo saat push ke `main`.
- Semua path relatif; jangan menambah konfigurasi base path.
- Tidak ada environment variable, secret, atau server.
- Setelah mengubah aset, cek halaman langsung di URL GitHub Pages.

---

## 13. Alur kerja yang disarankan

1. Baca `js/data.js` dan `js/i18n.js` sebelum mengubah tampilan.
2. Ubah konten di data, bukan di komponen.
3. Ubah render di `components.js`; tambahkan interaksi di `shell.js`.
4. Tambahkan key i18n di kedua bahasa.
5. Perbarui `DATA.site.build`/`updated`.
6. Uji kelima halaman, tiga tema, dua bahasa, guestbook, shortcut, dan mobile.
7. Perbarui README/PROMPT bila arsitektur berubah.

Perintah lokal:

```bash
python3 -m http.server 8000
```

Buka `http://localhost:8000/` (jangan `file://`).

---

## 14. Jebakan umum

- **Jangan** menambah framework, bundler, atau `package.json`.
- **Jangan** menambah gambar raster, ikon font, atau CDN.
- **Jangan** memanggil `t()` untuk key yang hanya ada di satu bahasa.
- **Jangan** menandai topik `completed` tanpa kode nyata.
- **Jangan** menaruh konten di HTML halaman; HTML hanya shell.
- **Jangan** memakai `innerHTML` dengan data pengguna tanpa `escapeHtml`.
- **Jangan** menambah fungsi global bernama sama; `shell.js` modul ES dan nama duplikat menggagalkan seluruh skrip.
- **Jangan** mengandalkan `localStorage` tanpa fallback; mode privat harus tetap bisa dipakai.
- **Jangan** menghapus boot skip; tanpa itu setiap navigasi memutar ulang boot.
- **Jangan** menambah gambar ke `assets/` tanpa memperbarui README dan alasan lisensi.

---

## 15. Atribusi dan lisensi

- **98.css** — MIT, © 2020 Jordan Scales. Referensi visual/struktural; tidak dimuat saat runtime.
- **Pixelated MS Sans Serif** — oleh “lou” (Fontstruct), **CC BY-SA 3.0**. Berkas lisensi ada di `assets/fonts/`; pertahankan atribusi.
- **Ikon + favicon** — SVG buatan tangan Rahmat Sunjani.
- **Kode dan konten** — © 1998–2026 Rahmat Sunjani.

Lisensi font bersifat share-alike: jika font dipakai ulang, sertakan atribusi dan lisensinya.

---

## 16. Checklist sebelum push

- [ ] `node --check` untuk setiap file JS yang diubah.
- [ ] Lima halaman tanpa error konsol.
- [ ] `en` dan `id` lengkap; tidak ada key mentah.
- [ ] Tiga tema tetap terbaca dan sejajar.
- [ ] 390 / 820 / 1440 px tanpa overflow horizontal.
- [ ] Keyboard: skip link, menu, dialog, Start, tab roadmap, Escape.
- [ ] Guestbook validasi, simpan, batas karakter, bertahan setelah reload.
- [ ] Boot hanya sekali per tab; preferensi bertahan.
- [ ] `DATA.site.build` dan `updated` diperbarui.
- [ ] README/PROMPT masih sesuai kode.

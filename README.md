# README — Animated Background Page (React + Canvas)

Komponen ini adalah halaman React sederhana yang menampilkan **animasi bola bergerak** sebagai latar belakang menggunakan `<canvas>`.
Kode **tidak lagi menyertakan kalkulator** (berbeda dengan versi sebelumnya) — sekarang fokus hanya pada background animasi + `Navbar`.

---

## Fitur

* 🎨 Latar animasi bola ungu (`#ad42f5`) dengan efek glow (`shadowBlur`).
* ✨ Bola bergerak acak, memantul di tepi layar.
* ⚡ Deteksi tabrakan antar bola (sederhana, dibalik arahnya).
* 📱 Responsif: otomatis menyesuaikan ukuran saat jendela di-*resize*.
* 🔗 Navbar terintegrasi di bagian atas halaman.

---

## Struktur File

```
src/
  components/
    Navbar.jsx             # Navbar yang diimpor
  pages/
    CalculatorPage.jsx     # File kode ini
  pages/
    CalculatorPage.css     # (opsional, bisa dipakai untuk styling tambahan)
```

---

## Cara Kerja

* **Inisialisasi**: Saat komponen di-*mount*, React `useEffect`:

  * Ambil `canvas` dan `ctx`.
  * Atur ukuran sesuai `window.innerWidth/Height`.
  * Buat hingga 30 bola dengan posisi acak (tidak saling overlap).
* **Animasi**:

  * Fungsi `draw()` dipanggil berulang via `requestAnimationFrame`.
  * Tiap frame:

    * Update posisi bola (`x`, `y`).
    * Pantulkan bila menabrak tepi.
    * Periksa tabrakan antar bola → jika jarak < radius gabungan, balik `dx`/`dy`.
    * Gambar bola (warna ungu dengan glow).
* **Resize Event**: Saat jendela diubah ukuran, canvas menyesuaikan ukuran baru.
* **Cleanup**: Listener resize dihapus saat komponen `unmount`.

---

## Penggunaan

1. Pastikan proyek React sudah siap.
2. Simpan kode di `src/pages/CalculatorPage.jsx`.
3. Pastikan ada komponen `Navbar` di `src/components/Navbar.jsx`.
4. Import di `App.jsx` atau via React Router:

```jsx
import CalculatorPage from './pages/CalculatorPage';

function App() {
  return <CalculatorPage />;
}
export default App;
```

---

## Kustomisasi

* **Jumlah bola**: ubah `while (balls.length < 30)` → ganti angka `30`.
* **Ukuran bola**: ubah `Math.random() * 40 + 30` (min 30, max 70).
* **Warna bola**: ubah `ctx.fillStyle = '#ad42f5'` dan `ctx.shadowColor`.
* **Efek glow**: atur `ctx.shadowBlur`.

---

## Catatan

* Algoritma tabrakan bola sederhana: hanya membalik arah kecepatan, tidak simulasi momentum realistis.
* `canvas` selalu diisi penuh sesuai ukuran jendela.
* Komponen ini bisa dipakai sebagai **background halaman lain** dengan menambahkan elemen konten di atas `<canvas>` (gunakan CSS `position: absolute` / `z-index`).

---

Mau aku bikinin versi di mana canvas ini jadi **background full-screen** tapi tetap bisa di-*overlay* konten lain (misalnya tombol, teks, atau form kalkulator)?

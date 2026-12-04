# 🎮 Game Tangkap Item

Game 2D sederhana untuk menangkap item jatuh yang berjalan di browser. Game ini dirancang khusus agar mudah dipasang di OBS saat live streaming.

## ✨ Fitur Utama
- **Start Screen**: Layer pembuka dengan instruksi tombol SPACE sebelum permainan dimulai.
- **8 Jenis Item**: Terdiri dari 4 item positif (menambah skor) dan 4 item negatif(mengurangi skor) dengan nilai dan kecepatan berbeda.
- **Efek Game Over Acak**: Jika skor mencapai 0 atau kurang, gambar acak akan muncul memenuhi layar selama 1 detik sebelum kembali ke Start Screen.

## 🕹️ Cara Bermain
- **`SPACE`**: Memulai permainan dari Start Screen.
- **`Panah Kiri` / `Panah Kanan`**: Menggerakan karakter pemain ke kiri dan kanan.

## 🛠️ Teknologi yang digunakan
- [Phase 4](https://docs.phaser.io/) (Game Engine 2D)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)

## 🚀 Cara Menjalankan

Pastikan kamu sudah menginstal [Node.js](https://nodejs.org/) di komputer kamu.

### Persiapan Awal
1. Clone repositori ini:
    ```bash
    git clone [https://github.com/badruti94/game-vtuber.git](https://github.com/badruti94/game-vtuber.git)
    ```
2. Masuk ke folder project:
    ```bash
    cd game-vtuber
    ```
3. Pasang semua paket yang dibutuhkan:
    ```bash
    npm install
    ```

### 2. Menjalankan Mode Pengembangkan (Development)
Gunakan cara ini saat kamu masih ingin mengubah kode atau gambar:
```bash
npm run dev
```
Setelah itu, buka browser dan kunjungi alamat `http://localhost:5173`.

### 3. Menjalankan Versi Siap Pakai(Production)
Gunakan cara ini untuk membangun dan mengetes versi akhir game.
1. Buat file siap pakai ke dalam folder `dist`:
    ```bash
    npm run build
    ```
2. Jalankan versi siap pakai tersebut secara lokal:
    ```bash
    npm run preview
    ```
Setelah itu, buka browser dan kunjungi alamat yang muncul di terminal

## 🎨 Mengganti Aset Gambar
Semua gambar disimpan di dalam folder `public/assets/` dengan nama file berikut:
- `bg.jpg` - Gambar latar belakang
- `player.png` - Gambar karakter pemain
- `pos_1.png` sampai `pos_4.png` - 4 gambar item penambah skor
- `pos_5.png` sampai `pos_8.png` - 4 gambar item pengurang skor
- `gameover_1.jpg` sampai `gameover_3.jpg` - Gambar layar penuh saat Game Over.
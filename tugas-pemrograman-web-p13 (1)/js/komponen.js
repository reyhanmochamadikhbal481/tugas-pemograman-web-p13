// js/komponen.js: model produk dan komponen kartu (pengayaan)
import { formatRupiah, el } from "./utils.js";

export class Produk {
  constructor({ id, nama, kategori, harga, gambar }) {
    Object.assign(this, { id, nama, kategori, harga, gambar });
  }

  get hargaRupiah() {
    return formatRupiah(this.harga);
  }
}

export function kartuProduk(produk, saatDipilih) {
  const { nama, kategori, gambar, hargaRupiah } = produk;
  const kartu = el("article", "kartu");

  // Gambar dibungkus button agar bisa dipilih lewat keyboard
  const tombol = el("button", "kartu__tombol");
  tombol.type = "button";

  const foto = el("img", "kartu__gambar");
  Object.assign(foto, { src: gambar, alt: `Foto produk ${nama}`, width: 320, height: 200 });
  tombol.append(foto);
  tombol.addEventListener("click", () => saatDipilih(produk, kartu));

  kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));
  kartu.addEventListener("mouseleave", () => kartu.classList.remove("kartu--sorot"));

  kartu.append(
    tombol,
    el("h3", "kartu__judul", nama),
    el("p", "kartu__kategori", kategori),
    el("p", "kartu__harga", hargaRupiah)
  );
  return kartu;
}

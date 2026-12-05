// js/galeri.js: interaksi galeri dan empat state antarmuka
import { ambilJSON } from "./api.js";
import { Produk, kartuProduk } from "./komponen.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const namaTerpilih = document.querySelector("#nama-terpilih");
const tombolCobaLagi = document.querySelector("#btn-coba-lagi");

const TEKS_AWAL = namaTerpilih.textContent;
const KELAS_STATUS = {
  loading: "status status--loading",
  empty: "status status--empty",
  success: "status status--success",
  error: "status status--error",
};

let urlTerakhir = "data/produk.json";
let nomorPermintaan = 0; // mencegah respons lama menimpa respons baru

function aturStatus(pesan, state) {
  statusBox.className = KELAS_STATUS[state] ?? "status";
  statusBox.setAttribute("role", state === "error" ? "alert" : "status");
  statusBox.setAttribute("aria-live", state === "error" ? "assertive" : "polite");
  statusBox.setAttribute("aria-busy", String(state === "loading"));
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;
  tombolCobaLagi.hidden = state !== "error";
}

function pilihProduk({ nama }, kartu) {
  namaTerpilih.textContent = `Produk dipilih: ${nama}`;
  grid.querySelectorAll(".kartu--aktif").forEach((lain) => lain.classList.remove("kartu--aktif"));
  kartu.classList.add("kartu--aktif");
}

export async function muatGaleri(url = "data/produk.json") {
  const nomor = ++nomorPermintaan;
  urlTerakhir = url;
  aturStatus("Memuat produk…", "loading");
  grid.replaceChildren();
  namaTerpilih.textContent = TEKS_AWAL;

  try {
    const data = await ambilJSON(url);
    if (nomor !== nomorPermintaan) return;

    if (!Array.isArray(data) || data.length === 0) {
      aturStatus("Belum ada produk untuk ditampilkan.", "empty");
      return;
    }

    const kartu = data.map((item) => kartuProduk(new Produk(item), pilihProduk));
    grid.replaceChildren(...kartu);
    aturStatus(`${data.length} produk berhasil dimuat.`, "success");
  } catch (galat) {
    if (nomor !== nomorPermintaan) return;
    console.error(`Gagal memuat ${url}: ${galat.message}`);
    aturStatus(`Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error");
  }
}

tombolCobaLagi.addEventListener("click", async () => {
  await muatGaleri(urlTerakhir);
  // Tombol sempat disembunyikan, jadi kembalikan fokus keyboard
  if (document.activeElement !== document.body) return;
  const tujuan = tombolCobaLagi.hidden ? document.querySelector("#btn-muat") : tombolCobaLagi;
  tujuan.focus();
});

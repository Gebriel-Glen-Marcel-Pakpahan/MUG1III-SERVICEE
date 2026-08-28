export const BRAND = "MUG1III";

export const WHATSAPP_DISPLAY = "0821-4122-9204";
export const WHATSAPP_LOCAL = "082141229204";
export const WHATSAPP_E164 = "6282141229204";

export const PACKAGES = [
  {
    id: "deep",
    name: "Deep Clean",
    price: 75_000,
    priceLabel: "75.000",
    tag: null as string | null,
    blurb: "Laptop berdebu, fan mulai berisik.",
    items: [
      "Bongkar interior",
      "Bersih debu fan & heatsink",
      "Bersih ventilasi",
      "Rakit kembali",
    ],
  },
  {
    id: "combo",
    name: "Clean + Repasta",
    price: 130_000,
    priceLabel: "130.000",
    tag: "Paling dipilih",
    blurb: "Laptop panas, throttle, atau lama tidak servis.",
    items: [
      "Semua isi Deep Clean",
      "Bersih sisa pasta lama",
      "Ganti thermal paste baru",
      "Cek suhu setelah rakit",
    ],
  },
  {
    id: "gaming",
    name: "Laptop Gaming",
    price: 150_000,
    priceLabel: "150.000",
    tag: null as string | null,
    blurb: "Laptop gaming / workstation — heatsink lebih rumit.",
    items: [
      "Deep clean + repasta",
      "Bongkaran lebih kompleks",
      "Pasta lebih banyak",
      "Perhatian ekstra heatpipe",
    ],
  },
] as const;

export type PackageId = (typeof PACKAGES)[number]["id"];

export const BENEFITS = [
  {
    title: "Suhu lebih rendah",
    body: "Pasta baru menghantar panas ke heatsink lebih baik.",
  },
  {
    title: "Fan lebih senyap",
    body: "Panas terbuang, fan tidak perlu putar kencang terus.",
  },
  {
    title: "Performa stabil",
    body: "CPU/GPU jarang turun kecepatan karena panas.",
  },
  {
    title: "Komponen awet",
    body: "Suhu terkontrol, umur mesin lebih panjang.",
  },
] as const;

export const STEPS = [
  { n: "01", title: "Cek kondisi", body: "Tipe laptop, keluhan, paket yang pas." },
  { n: "02", title: "Bongkar & clean", body: "Debu fan, heatsink, ventilasi dibersihkan." },
  { n: "03", title: "Repasta", body: "Pasta lama dibersihkan, diganti yang baru." },
  { n: "04", title: "Rakit & cek", body: "Dirakit rapi, dicek suhu dan kipas." },
] as const;

export const DISCLAIMER =
  "Tidak ada garansi. Setiap laptop beda kondisi debu, pasta, dan hardware. Kami kerjakan teliti — hasil menyesuaikan unit.";

export function formatBookingMessage(input: {
  name: string;
  phone: string;
  laptop: string;
  packageId: PackageId;
  note: string;
}) {
  const pkg = PACKAGES.find((p) => p.id === input.packageId) ?? PACKAGES[1];
  const name = input.name.trim() || "—";
  const phone = input.phone.trim() || "—";
  const laptop = input.laptop.trim() || "—";
  const note = input.note.trim();
  return `Halo ${BRAND}, saya mau booking.

Nama: ${name}
Nomor: ${phone}
Laptop: ${laptop}
Paket: ${pkg.name} (Rp${pkg.priceLabel})${note ? `\nKeluhan: ${note}` : ""}`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export function normalizePhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("62")) return `0${digits.slice(2)}`;
  if (digits.startsWith("8") && !digits.startsWith("08")) return `0${digits}`;
  return digits;
}

export function isValidPhone(input: string) {
  return /^08[0-9]{8,12}$/.test(normalizePhone(input));
}

import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="wrap py-[clamp(56px,9vw,150px)]">
      <h1 className="text-[clamp(40px,5vw,84px)] font-bold">Halaman ini tidak ada.</h1>
      <p className="mt-4 max-w-[48ch] text-[19px]">Alamatnya mungkin salah ketik, atau halamannya sudah dipindah. Coba cari lewat kotak di atas.</p>
      <Link to="/" className="btn btn-primary mt-7">Lihat semua pelajaran</Link>
    </section>
  );
}

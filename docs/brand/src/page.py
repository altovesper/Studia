"""Story page for the Studia logo."""

INK, MARKER, PEN, PAPER, LINE = "#17223B", "#FFE04A", "#2347C5", "#F2F5FA", "#D5DCE8"


def s(body, cls=""):
    return f'<svg class="{cls}" viewBox="0 0 96 96" aria-hidden="true">{body}</svg>'


OLD = f'<path d="M48 40Q32 30 14 34V74Q32 70 48 80Q64 70 82 74V34Q64 30 48 40Z" fill="#25a9c0" stroke="#0b2545" stroke-width="3"/><path d="M48 10L82 22L48 34L14 22Z" fill="#0b2545"/><path d="M34 54L45 65L66 42" fill="none" stroke="#ff6a2f" stroke-width="7"/>'
BUBBLE = f'<ellipse cx="48" cy="48" rx="33" ry="38" fill="none" stroke="#0B7285" stroke-width="6.5"/><path d="M70 24Q40 18 34 32Q30 44 50 48Q68 53 62 65Q54 78 24 72" fill="none" stroke="#20262B" stroke-width="13" stroke-linecap="round"/>'
PEN_SHAPE = f'<g transform="rotate(38 48 48)"><path d="M36 6H60V58H36Z" fill="{MARKER}"/><path d="M36 58H60L56 72H40Z" fill="{INK}"/><path d="M41 72H55V84L41 89Z" fill="{MARKER}" stroke="{INK}" stroke-width="2.5"/></g>'


def page(mark, letter, swipe):
    d, w = letter
    glyph = f'<path transform="translate({48 - w / 2:.2f} 80.5)" d="{d}" fill="{INK}"/>'
    block = f'<path d="M6 14H90V86H6Z" fill="{MARKER}"/>{glyph}'
    dirs = [
        ("Buku, topi, centang", OLD, "Logo pertama. Tiga lambang sekaligus, dan semuanya bisa dipakai aplikasi belajar mana pun."),
        ("Bulatan lembar jawaban", BUBBLE, "Bercerita tentang ujian, bukan belajar. Orang yang belum pernah melihat LJK membacanya sebagai coretan."),
        ("Pena stabilo", PEN_SHAPE, "Alatnya langsung dikenali, tetapi namanya hilang dan bentuknya cocok untuk toko alat tulis."),
        ("S di kotak kuning", block, "Terbaca jelas, tetapi kotaknya bisa milik siapa saja. Tetap dipakai untuk ukuran kecil."),
        ("S yang distabilo", mark, "Dipilih. Satu huruf, satu sapuan, dan gerakannya sama dengan yang terjadi di halaman belajar."),
    ]
    dirs = "".join(f"<li>{s(b)}<h3>{n}</h3><p>{t}</p></li>" for n, b, t in dirs)
    grid = "".join(f'<path d="M{i} 0V96M0 {i}H96" stroke="{PEN}" stroke-opacity="{.5 if i == 48 else .2}" stroke-width=".3"/>' for i in range(0, 97, 8))
    small = '<img src="../../public/favicon.svg" alt="" width="{0}" height="{0}">'
    sizes = "".join(f'<figure>{small.format(px) if px <= 24 else f"""<img src="mark.svg" alt="" width="{px}" height="{px}">"""}<figcaption>{px} px</figcaption></figure>' for px in (96, 48, 32, 24, 16))
    colours = "".join(f'<tr><td><i style="background:{c}"></i>{n}</td><td>{c}</td><td>{r}</td></tr>' for n, c, r in [
        ("Tinta", INK, "Huruf, teks, dan tombol di atas warna pelajaran"),
        ("Stabilo", MARKER, "Sapuan di logo, bab yang selesai, jawaban yang benar"),
        ("Pena biru", PEN, "Tombol utama dan tautan"),
        ("Kertas", PAPER, "Pita latar dan daftar isi"),
        ("Garis buku", LINE, "Pembatas baris")])
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cerita logo Studia</title>
<link rel="icon" href="../../public/favicon.svg">
<style>
@font-face {{ font-family: Atkinson; src: url(../../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2); font-weight: 200 800; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font: 18px/1.65 Atkinson, system-ui, sans-serif; color: {INK}; background: #fff; }}
section {{ padding: clamp(56px, 7vw, 112px) max(clamp(20px, 5vw, 96px), calc(50vw - 840px)); }}
section:nth-of-type(odd) {{ background: {PAPER}; }}
section.open {{ background: {MARKER}; }}
h1, h2, h3 {{ line-height: 1.08; letter-spacing: -.02em; text-wrap: balance; }}
h1 {{ font-size: clamp(42px, 5.6vw, 92px); font-weight: 800; max-width: 14ch; }}
h2 {{ font-size: clamp(30px, 3.2vw, 50px); font-weight: 750; max-width: 24ch; margin-bottom: 20px; }}
h3 {{ font-size: 22px; font-weight: 700; margin: 16px 0 6px; }}
p {{ max-width: 66ch; }} p + p {{ margin-top: 12px; }} ul {{ list-style: none; }}
.swipe {{ background: {MARKER}; padding: .02em .18em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }}
.top {{ display: grid; grid-template-columns: 1fr minmax(260px, 560px); gap: 48px; align-items: center; }}
.top div {{ background: #fff; border-radius: 12px; padding: clamp(32px, 5vw, 72px); }} .top img {{ width: 100%; }}
.dirs {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 40px 32px; margin-top: 36px; }} .dirs svg {{ width: 128px; }} .dirs p {{ font-size: 16px; }}
.parts {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; }} .parts li {{ display: flex; gap: 24px; align-items: center; }} .parts svg {{ width: 116px; flex: none; }} .parts h3 {{ margin-top: 0; }}
.build {{ display: grid; grid-template-columns: minmax(260px, 520px) 1fr; gap: clamp(32px, 6vw, 96px); align-items: center; }}
.forms {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }} .forms div {{ min-height: 190px; display: grid; place-items: center; padding: 28px; border-radius: 12px; }} .forms img {{ height: 72px; max-width: 100%; }}
.sizes {{ display: flex; flex-wrap: wrap; align-items: end; gap: 32px; margin-top: 32px; }} figcaption {{ font-size: 15px; margin-top: 8px; }}
table {{ border-collapse: collapse; width: 100%; max-width: 900px; }} td, th {{ border-bottom: 1px solid {LINE}; padding: 12px 14px 12px 0; text-align: left; vertical-align: top; }}
i {{ display: inline-block; width: 28px; height: 22px; border: 1px solid {INK}33; border-radius: 3px; vertical-align: middle; margin-right: 10px; }}
@media (max-width: 760px) {{ .top, .build {{ grid-template-columns: 1fr; }} }}
</style>
</head>
<body>
<section class="open"><div class="top"><h1>Huruf pertama yang distabilo.</h1><div><img src="lockup.svg" alt="Logo Studia"></div></div></section>

<section><h2>Aplikasi belajar memakai lambang yang sama</h2>
<p>Buku terbuka, topi wisuda, lampu, dan centang sudah ada di mana-mana. Lambang itu memberi tahu "ini tempat belajar", tetapi tidak menunjukkan cara belajarnya.</p>
<p>Logo Studia harus langsung terasa sebagai kegiatan belajar, tetap menyebut namanya, dan terbaca di tab browser.</p></section>

<section><h2>Bahannya satu sapuan stabilo</h2>
<p>Saat membaca bahan ujian, tangan menandai <span class="swipe">bagian yang ingin diingat</span>. Gerakan itu dikenal semua mahasiswa, dari jurusan mana pun, jadi tetap cocok ketika Studia berisi pelajaran selain IT.</p></section>

<section><h2>Dua bagian</h2><ul class="parts">
<li>{s(f'<path d="{swipe}" fill="{MARKER}"/>')}<div><h3>Sapuan</h3><p>Ujungnya miring karena mata stabilo berbentuk pahat. Sisi atasnya naik sedikit, seperti garis yang ditarik tangan.</p></div></li>
<li>{s(glyph)}<div><h3>Huruf S</h3><p>Huruf pertama dari nama. S yang sama memulai kata Studia, jadi nama dibaca sekali saja.</p></div></li>
</ul></section>

<section><h2>Arah yang dicoba</h2><ul class="dirs">{dirs}</ul></section>

<section><h2>Sapuan yang sama bekerja di dalam produk</h2>
<p>Judul bab distabilo setelah bab itu selesai dibaca. Jawaban yang benar distabilo setelah soal dijawab. Tiap pelajaran memakai warna stabilonya sendiri.</p>
<p>Karena punya arti, sapuan tidak dipakai sebagai hiasan judul atau tombol.</p></section>

<section><div class="build">{s(mark + grid)}<div><h2>Konstruksi</h2>
<p>Kisi 96 satuan, garis bantu setiap 8. Sapuan selebar 87 dan setinggi 75, dengan sisi kiri dan kanan miring ke arah yang sama.</p>
<p>Hurufnya Atkinson Hyperlegible Next tebal 800, ukuran 88 satuan, dan berdiri di garis 80,5. Kaki huruf berada di dalam sapuan supaya tanda tidak goyah.</p>
<p>Versi satu warna memotong huruf dari sapuan. Untuk 24 px ke bawah, sapuan diganti kotak bersudut 14 dengan huruf lebih besar.</p></div></div></section>

<section><h2>Bentuk dan ukuran</h2>
<div class="forms"><div style="background:#fff;border:1px solid {LINE}"><img src="lockup.svg" alt="Lockup di latar terang"></div><div style="background:{INK}"><img src="lockup-dark.svg" alt="Lockup di latar gelap"></div><div style="background:#fff;border:1px solid {LINE}"><img src="mark-mono.svg" alt="Satu warna"></div><div style="background:{PAPER}"><img src="icon.svg" alt="Ikon aplikasi" style="border-radius:16px"></div></div>
<div class="sizes">{sizes}</div></section>

<section><h2>Warna dan huruf</h2>
<table><tr><th>Nama</th><th>Hex</th><th>Peran</th></tr>{colours}</table>
<p style="margin-top:24px">Seluruh teks memakai Atkinson Hyperlegible Next, huruf yang dirancang Braille Institute agar tiap karakter mudah dibedakan. Angka nol bergaris miring supaya tidak tertukar dengan huruf O di soal kode.</p></section>

<section><h2>Aturan</h2>
<table><tr><td>Ruang kosong</td><td>Seperempat tinggi tanda di semua sisi</td></tr>
<tr><td>Ukuran minimum</td><td>Tanda 16 px dengan versi kecil, lockup setinggi 24 px</td></tr>
<tr><td>Latar gelap</td><td>Sapuan tetap kuning, huruf "tudia" menjadi putih</td></tr>
<tr><td>Latar kuning</td><td>Pakai versi satu warna, atau letakkan lockup di atas putih</td></tr>
<tr><td>Yang dihindari</td><td>Mengganti warna sapuan, meluruskan ujungnya, menambah gambar pena, menulis S dua kali</td></tr></table></section>
</body>
</html>
"""

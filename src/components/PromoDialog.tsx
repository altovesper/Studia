import { useEffect, useRef } from "react";

const SITE = "https://scripta.web.id";
const EMAIL = "works.scripta@gmail.com";
const MAIL_SUBJECT = "Project sejenis Studia";

/** Perkenalan SCRIPTA Team, dibuka dari footer. Tidak muncul sendiri supaya layar pertama langsung bisa dipakai. */
export function PromoDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-labelledby="promo-title"
      className="m-auto w-[min(540px,94vw)] overflow-hidden rounded-2xl bg-sheet p-0 text-ink backdrop:bg-ink/60"
    >
      <header className="flex items-center gap-4 bg-navy px-5 py-4 text-white">
        <img src="/scripta.png" alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
        <div>
          <p className="text-[16px] text-white/80">Dipersembahkan oleh</p>
          <h2 id="promo-title" className="text-[28px] font-bold leading-tight">SCRIPTA Team</h2>
        </div>
      </header>

      <div className="space-y-4 px-5 py-5 text-[17px] leading-relaxed">
        <p>
          <strong>Studia</strong> adalah project hasil karya <strong>SCRIPTA Team</strong>, dibuat untuk membantu
          mahasiswa belajar lewat materi ringkas, kasus, dan latihan soal.
        </p>

        <div className="note">
          <p className="font-bold">Punya ide project sejenis?</p>
          <p className="mt-1 text-[16px]">
            Butuh website, aplikasi, atau tools yang menyelesaikan masalah nyata di kampus, organisasi, atau bisnismu?
            Ceritakan kebutuhanmu, SCRIPTA Team siap membantu mewujudkannya.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a className="btn btn-primary px-4 py-2.5 text-[16px]" href={SITE} target="_blank" rel="noopener noreferrer">
            Kunjungi scripta.web.id
          </a>
          <a className="btn btn-outline px-4 py-2.5 text-[16px]" href={`mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`}>
            Hubungi kami
          </a>
        </div>

        <p className="text-[16px] text-muted">Email: {EMAIL}</p>

        <div className="text-center">
          <button type="button" className="btn btn-ghost" onClick={onClose} autoFocus>
            Tutup
          </button>
        </div>
      </div>
    </dialog>
  );
}

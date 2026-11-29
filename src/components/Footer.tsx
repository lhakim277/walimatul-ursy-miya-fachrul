import { WEDDING_DATA } from "@/lib/weddingData";
import { MegaMendungCorner, MelatiDivider } from "./SundaOrnaments";

export function Footer() {
  return (
    <footer
      id="end"
      className="bg-sunda-teak relative overflow-hidden border-t border-gold-soft/20 bg-teak px-6 pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-center text-pearl sm:px-10 lg:pb-20"
    >
      <MegaMendungCorner position="bottom-right" tone="dark" />

      <div className="relative z-[1] mx-auto w-full max-w-[540px]">
        <p className="text-[0.8125rem] font-medium text-gold-soft">
          Hatur nuhun · Terima kasih
        </p>

        <p className="mx-auto mt-4 max-w-[44ch] text-base leading-[1.7] text-sand-light">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
          putra-putri kami. Atas kehadiran dan doa restunya kami ucapkan terima
          kasih.
        </p>

        <p className="mt-6 font-serif text-[2rem] font-normal tracking-[-0.015em] text-pearl">
          {WEDDING_DATA.coupleShort.bride} &amp;{" "}
          {WEDDING_DATA.coupleShort.groom}
        </p>

        <MelatiDivider className="my-5" tone="dark" />

        <p className="text-sm text-sand-muted">Hormat kami</p>
        <p className="mt-1 font-serif text-lg font-normal text-pearl">
          {WEDDING_DATA.hostFamily}
        </p>

        <p className="mt-4 font-serif text-base italic text-sand-light">
          Wassalamu’alaikum Warahmatullahi Wabarakatuh
        </p>
      </div>
    </footer>
  );
}

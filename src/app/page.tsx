import { Acara } from "@/components/Acara";
import { Ayat } from "@/components/Ayat";
import { BottomNav } from "@/components/BottomNav";
import { Cover } from "@/components/Cover";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import {
  InvitationProvider,
  InvitationShell,
} from "@/components/InvitationProvider";
import { Mempelai } from "@/components/Mempelai";
import { MusicPlayer } from "@/components/MusicPlayer";
import { RSVP } from "@/components/RSVP";
import { SigerSundaIcon } from "@/components/SundaOrnaments";
import { Toast } from "@/components/Toast";
import { TurutMengundang } from "@/components/TurutMengundang";
import { WEDDING_DATA } from "@/lib/weddingData";

interface HomePageProps {
  searchParams: Promise<{ to?: string | string[] }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const rawTo = Array.isArray(params?.to) ? params.to[0] : params?.to;
  const initialGuestName =
    rawTo && rawTo.trim() ? rawTo.trim().slice(0, 60) : "Tamu Undangan";

  return (
    <InvitationProvider initialGuestName={initialGuestName}>
      <Cover />

      <InvitationShell>
        <Hero />

        <div className="min-w-0 bg-ivory">
          {/* Compact mobile header band shown after opening the Cover */}
          <header className="border-b border-line bg-pearl px-6 pt-[calc(1rem+env(safe-area-inset-top))] pb-4 text-center lg:hidden">
            <SigerSundaIcon className="mx-auto h-6 w-16 text-gold" />
            <p className="mt-1 font-serif text-lg font-normal text-teak">
              {WEDDING_DATA.coupleShort.bride} &amp;{" "}
              {WEDDING_DATA.coupleShort.groom}
            </p>
            <p className="text-[0.8125rem] text-muted">
              {WEDDING_DATA.dateLabel}
            </p>
          </header>

          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Mempelai />
            <Ayat />
            <Acara />
            <TurutMengundang />
            <RSVP />
          </main>

          <Footer />
        </div>
      </InvitationShell>

      <MusicPlayer />
      <BottomNav />
      <Toast />
    </InvitationProvider>
  );
}

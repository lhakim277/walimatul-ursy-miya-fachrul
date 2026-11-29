import { Acara } from "@/components/Acara";
import { Ayat } from "@/components/Ayat";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InvitationProvider } from "@/components/InvitationProvider";
import { Mempelai } from "@/components/Mempelai";
import { MusicPlayer } from "@/components/MusicPlayer";
import { RSVP } from "@/components/RSVP";
import { Toast } from "@/components/Toast";
import { TurutMengundang } from "@/components/TurutMengundang";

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
      <div className="min-h-[100svh] lg:grid lg:grid-cols-[minmax(380px,43%)_1fr] lg:items-start">
        <Hero />

        <div className="min-w-0 bg-pearl">
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Mempelai />
            <Ayat />
            <Acara />
            <TurutMengundang />
            <RSVP />
          </main>

          <Footer />
        </div>
      </div>

      <MusicPlayer />
      <BottomNav />
      <Toast />
    </InvitationProvider>
  );
}

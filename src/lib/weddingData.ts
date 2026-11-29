export const WEDDING_DATA = {
  eventTitle: "Undangan Walimatul Ursy",
  eventSubtitle: "Tasyakuran Walimatul Ursy",
  hostFamily: "Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah",
  coupleShort: {
    bride: "Mia",
    groom: "Fachrul",
  },
  dateLabel: "Selasa, 8 Desember 2026",
  dateCompact: "08 · 12 · 2026",
  eventTargetIso: "2026-12-08T09:00:00+07:00",
  youtubeVideoId: "WNw2yH_waVc",
  mapsUrl:
    "https://www.google.com/maps/place/6%C2%B046'06.1%22S+107%C2%B022'11.0%22E/@-6.76837,107.3671331,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.76837!4d107.369708?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  couple: [
    {
      name: "Mia Siti Saniati",
      childOrder: "Putri ke-2 dari",
      father: "Bpk. Salimudin",
      mother: "Ibu Nani Rohaeni",
      image: "/images/mia.webp",
      width: 900,
      height: 1200,
    },
    {
      name: "Fachrul Septian Sutijar",
      childOrder: "Putra ke-2 dari",
      father: "Bpk. Tatang Hidayat",
      mother: "Ibu Uun Rukiah",
      image: "/images/fachrul.webp",
      width: 900,
      height: 1200,
    },
  ],
  event: {
    title: "Tasyakuran Walimatul Ursy",
    day: "Selasa, 8 Desember 2026",
    time: "09.00 WIB – Selesai",
    locationTitle: "Kp. Babakan Cikiray RT 02/RW 13",
    locationLines: ["Desa Nanggeleng, Kec. Cipeundeuy", "Kab. Bandung Barat"],
  },
  schedules: [
    {
      id: "walimatul-ursy",
      title: "Tasyakuran Walimatul Ursy",
      targetIso: "2026-12-08T09:00:00+07:00",
      time: "09.00 WIB – Selesai",
    },
    {
      id: "akad-nikah",
      title: "Akad Nikah",
      targetIso: "2026-12-13T09:00:00+07:00",
      time: "09.00 – 11.00 WIB",
    },
  ],
  coHosts: [
    {
      name: "Keluarga Bapak Suparman & Ibu Rosmayati",
      role: null,
    },
    {
      name: "Keluarga Besar Alm. Bapak Apar & Alm. Ibu Acih",
      role: null,
    },
    {
      name: "Ahmad Yusuf Suhendar, S.IP.",
      role: "Ketua RW 13",
    },
    {
      name: "Zainal Aripin",
      role: "Tokoh Masyarakat",
    },
    {
      name: "Eman Mahrisi",
      role: "Tokoh Agama",
    },
    {
      name: "Soleh",
      role: "Ketua DKM",
    },
    {
      name: "Saepul Malik, M.Pd",
      role: "Ketua PKBM",
    },
    {
      name: "Ibu Nining Yuningsih, S.Pd",
      role: "Ketua Himpaudi",
    },
    {
      name: "Keluarga Besar PAUD KHADIJAH",
      role: null,
    },
  ],
} as const;

export function buildCalendarIcs(): string {
  const escapedLocation =
    "Kp. Babakan Cikiray RT 02/RW 13\\, Desa Nanggeleng\\, Kec. Cipeundeuy\\, Kab. Bandung Barat";

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Walimatul Ursy Mia & Fachrul//ID",
    "BEGIN:VEVENT",
    "UID:walimatul-ursy-mia-fachrul-20261208@undangan",
    "DTSTAMP:20261127T000000Z",
    "DTSTART:20261208T020000Z",
    "DTEND:20261208T080000Z",
    "SUMMARY:Tasyakuran Walimatul Ursy Mia & Fachrul",
    `LOCATION:${escapedLocation}`,
    "DESCRIPTION:Tasyakuran Walimatul Ursy Mia Siti Saniati & Fachrul Septian Sutijar - Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah (09.00 WIB s/d Selesai)",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:akad-nikah-mia-fachrul-20261213@undangan",
    "DTSTAMP:20261127T000000Z",
    "DTSTART:20261213T020000Z",
    "DTEND:20261213T040000Z",
    "SUMMARY:Akad Nikah Mia & Fachrul",
    `LOCATION:${escapedLocation}`,
    "DESCRIPTION:Akad Nikah Mia Siti Saniati & Fachrul Septian Sutijar - Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah (09.00 - 11.00 WIB)",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

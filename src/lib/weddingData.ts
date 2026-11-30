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
  mapsUrl: "https://maps.google.com/?q=-6.768641,107.370316",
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
      name: "Fachrul Septian Sutizar",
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
    locationTitle: "Kp. Babakan Cikiray RT 03/RW 13",
    locationLines: ["Desa Nanggeleng, Kec. Cipeundeuy", "Kab. Bandung Barat"],
  },
  schedules: [
    {
      id: "walimatul-ursy",
      title: "Tasyakuran Walimatul Ursy",
      targetIso: "2026-12-08T09:00:00+07:00",
      time: "09.00 WIB – Selesai",
      locationTitle: "Kp. Babakan Cikiray RT 03/RW 13",
      locationLines: ["Desa Nanggeleng, Kec. Cipeundeuy", "Kab. Bandung Barat"],
      mapsUrl: "https://maps.google.com/?q=-6.768641,107.370316",
      icsFilename: "tasyakuran-walimatul-ursy-mia-fachrul.ics",
      icsUid: "walimatul-ursy-mia-fachrul-20261208@undangan",
      icsStartUtc: "20261208T020000Z",
      icsEndUtc: "20261208T080000Z",
      icsSummary: "Tasyakuran Walimatul Ursy Mia & Fachrul",
      icsDescription:
        "Tasyakuran Walimatul Ursy Mia Siti Saniati & Fachrul Septian Sutizar - Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah (09.00 WIB s/d Selesai)",
    },
    {
      id: "akad-nikah",
      title: "Akad Nikah",
      targetIso: "2026-12-13T09:00:00+07:00",
      time: "09.00 – 11.00 WIB",
      locationTitle: "Kp. Babakan Cikiray RT 02/RW 13",
      locationLines: ["Desa Nanggeleng, Kec. Cipeundeuy", "Kab. Bandung Barat"],
      mapsUrl:
        "https://www.google.com/maps/place/6%C2%B046'06.1%22S+107%C2%B022'11.0%22E/@-6.7683611,107.3697222,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.7683611!4d107.3697222?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
      icsFilename: "akad-nikah-mia-fachrul.ics",
      icsUid: "akad-nikah-mia-fachrul-20261213@undangan",
      icsStartUtc: "20261213T020000Z",
      icsEndUtc: "20261213T040000Z",
      icsSummary: "Akad Nikah Mia & Fachrul",
      icsDescription:
        "Akad Nikah Mia Siti Saniati & Fachrul Septian Sutizar - Keluarga Bpk. Tatang Hidayat dan Ibu Uun Rukiah (09.00 - 11.00 WIB)",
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
      role: "Ketua Yayasan PKBM Al-Bayan",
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

export type ScheduleItem = (typeof WEDDING_DATA.schedules)[number];

export function buildCalendarIcs(schedule: ScheduleItem): string {
  const escapedLocation = [
    schedule.locationTitle,
    ...schedule.locationLines,
  ]
    .join(", ")
    .replaceAll(",", "\\,");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Walimatul Ursy Mia & Fachrul//ID",
    "BEGIN:VEVENT",
    `UID:${schedule.icsUid}`,
    "DTSTAMP:20261130T000000Z",
    `DTSTART:${schedule.icsStartUtc}`,
    `DTEND:${schedule.icsEndUtc}`,
    `SUMMARY:${schedule.icsSummary}`,
    `LOCATION:${escapedLocation}`,
    `DESCRIPTION:${schedule.icsDescription}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

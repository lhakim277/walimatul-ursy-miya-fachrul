import { WEDDING_DATA } from "@/lib/weddingData";

export function TurutMengundang() {
  return (
    <section
      id="turut-mengundang"
      aria-labelledby="keluarga-heading"
      className="scroll-mt-6 border-y border-line bg-ivory px-6 py-16 text-center sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[540px]">
        <p className="text-[0.8125rem] font-medium text-gold">
          Kami yang berbahagia
        </p>
        <p className="mt-2 font-serif text-[1.35rem] font-normal leading-[1.35] text-teak sm:text-[1.5rem]">
          {WEDDING_DATA.hostFamily}
        </p>

        <div className="mt-10">
          <h2
            id="keluarga-heading"
            className="text-[0.8125rem] font-medium text-gold"
          >
            Turut mengundang
          </h2>

          <ul className="mt-4 divide-y divide-line border-y border-line text-left">
            {WEDDING_DATA.coHosts.map((host) => (
              <li
                key={host.name}
                className="flex flex-col justify-between gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="text-base font-medium text-teak">
                  {host.name}
                </span>
                {host.role && (
                  <span className="text-sm text-muted sm:shrink-0">
                    {host.role}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

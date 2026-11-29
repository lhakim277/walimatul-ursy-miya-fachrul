import { MelatiDivider } from "./SundaOrnaments";

export function Ayat() {
  return (
    <section
      id="ayat"
      aria-label="Kutipan Al-Qur'an Surah Ar-Rum ayat 21"
      className="scroll-mt-6 bg-pearl text-center"
    >
      <div className="sunda-kawung-strip" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[540px] px-6 py-16 sm:px-10 sm:py-20">
        <p
          lang="ar"
          dir="rtl"
          className="font-arabic text-[1.55rem] leading-[2.2] text-teak sm:text-[1.8rem]"
        >
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
          لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ
          إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
        </p>

        <MelatiDivider className="my-6" />

        <blockquote className="m-0">
          <p className="font-serif text-base italic leading-[1.8] text-ink sm:text-[1.0625rem]">
            “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
            pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa
            tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
            sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat
            tanda-tanda bagi kaum yang berpikir.”
          </p>
        </blockquote>

        <p className="mt-5 text-[0.8125rem] font-medium text-gold">
          QS. Ar-Rum : 21
        </p>
      </div>

      <div className="sunda-kawung-strip" aria-hidden="true" />
    </section>
  );
}


import Link from "next/link";
import {
  BookOpen,
  Palette,
  Feather,
  Layers,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "CULTURE",
    description:
      "Celebrating the beauty of Urdu language and cultural identity.",
  },
  {
    icon: Palette,
    title: "CREATIVITY",
    description:
      "Turning artistic ideas into distinctive wearable designs.",
  },
  {
    icon: Layers,
    title: "MEANING",
    description:
      "Every design carries a thought, a feeling and a story.",
  },
  {
    icon: Feather,
    title: "IDENTITY",
    description:
      "Wear what represents you. Express what words cannot.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#F5EFE7] text-[#4A100E]">

      {/* ABOUT HERO BANNER */}
      <section className="w-full overflow-hidden">
        <img
          src="/images/about-hero.png"
          alt="VOID THEORY Khuwaaish collection campaign"
          className="block h-auto w-full"
        />
      </section>

      {/* OUR STORY */}
      <section className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 lg:px-16 lg:py-28">

        <div className="overflow-hidden bg-[#EDE2D6]">
          <img
            src="/images/sabr-back.png"
            alt="Sabr Graphic Tee design"
            className="block h-auto w-full object-contain"
          />
        </div>

        <div>
          <p className="mb-5 text-[11px] font-semibold tracking-[0.3em]">
            OUR STORY
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            The Idea Behind
            <br />
            VOID THEORY.
          </h2>

          <p className="mt-7 text-base leading-8 text-[#79564D]">
            VOID THEORY is built around the idea that clothing
            can be more than something you wear. It can represent
            a thought, a feeling, a story or a part of who you are.
          </p>

          <p className="mt-4 text-base leading-8 text-[#79564D]">
            Inspired by Urdu culture, language and artistic
            expression, we bring meaningful ideas into
            contemporary streetwear.
          </p>

          <div className="mt-8 h-[2px] w-14 bg-[#4A100E]" />
        </div>

      </section>

      {/* PHILOSOPHY */}
      <section className="mx-auto max-w-[1450px] px-6 pb-20 md:px-12 lg:px-16">

        <p className="mb-4 text-[11px] font-semibold tracking-[0.3em]">
          OUR PHILOSOPHY
        </p>

        <h2 className="mb-10 font-serif text-4xl md:text-5xl">
          What We Stand For.
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="flex items-center gap-6 rounded-xl bg-[#EDE2D6] p-7 transition duration-300 hover:bg-[#E7D7C8] md:p-9"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border-r border-[#BDA18F] pr-5">
                  <Icon size={34} strokeWidth={1.2} />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold tracking-[0.12em]">
                    {value.title}
                  </h3>

                  <p className="mt-2 max-w-sm font-serif text-base italic leading-relaxed text-[#79564D]">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* OUR VISION */}
      <section className="grid grid-cols-1 bg-[#EDE2D6] md:grid-cols-2">

        <div className="flex flex-col justify-center px-7 py-16 md:px-14 lg:px-20">

          <p className="mb-5 text-[11px] font-semibold tracking-[0.3em]">
            OUR VISION
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Where We're Headed.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#79564D]">
            To bring cultural inspiration into modern fashion
            and create designs that connect with people beyond
            appearance.
          </p>

          <div className="mt-8 h-[2px] w-14 bg-[#4A100E]" />

        </div>

        <div className="min-h-[350px] overflow-hidden">
          <img
            src="/images/memories-back.png"
            alt="Currency of Memories bottle green hoodie"
            className="h-full min-h-[350px] w-full object-cover"
          />
        </div>

      </section>

      {/* CLOSING BANNER */}
      <section className="px-5 py-16 md:px-12 lg:px-16">

        <div className="relative overflow-hidden rounded-xl bg-[#4A100E] px-6 py-16 text-center text-[#F5EFE7] md:py-24">

          <p className="mb-5 text-[10px] tracking-[0.35em] text-[#D9B99A]">
            VOID THEORY
          </p>

          <h2 className="font-serif text-5xl md:text-7xl">
            Wear your story.
          </h2>

          <p className="mt-5 font-serif text-lg italic text-[#D9B99A]">
            Beyond the ordinary.
          </p>

          <div className="mx-auto my-7 h-[1px] w-12 bg-[#D9B99A]" />

          <p className="text-[11px] tracking-[0.35em]">
            MADE IN PAKISTAN
          </p>

          <Link
            href="/t-shirts"
            className="mt-9 inline-flex items-center gap-3 border border-[#D9B99A] px-7 py-3 text-xs tracking-[0.15em] text-[#F5EFE7] transition duration-300 hover:bg-[#D9B99A] hover:text-[#4A100E]"
          >
            EXPLORE THE COLLECTION
            <ArrowRight size={15} />
          </Link>

        </div>

      </section>

    </main>
  );
}

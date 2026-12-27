import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import data from "../data/birthdayData";
import { imageFallback as fallback } from "../lib/imageFallback";

export default function MemoriesScrapbook({ go }) {
  const celebrate = () =>
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.7 },
      colors: ["#F4C95D", "#E5989B", "#7A2E38"],
      disableForReducedMotion: true,
    });

  return (
    <section className="mx-auto min-h-[100svh] w-full max-w-[430px] px-5 pb-28 pt-20">
      <h2 className="mb-10 text-center font-display text-4xl">Our scrapbook</h2>

      {data.timeline.map((m, i) => (
        <div key={i} className="mb-14">
          <h3 className="mb-5 text-center font-display text-xl text-wine">{m.chapter}</h3>
          <figure
            className={`relative bg-white p-3 pb-8 shadow-lg ${i % 2 ? "rotate-2" : "-rotate-2"}`}
          >
            <span className="tape -left-4 -rotate-45" />
            <span className="tape -right-4 rotate-45" />
            <img
              src={m.src}
              onError={fallback}
              alt={m.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <div className="mt-6 px-1">
            <h4 className="font-display text-2xl">{m.title}</h4>
            <span className="my-2 inline-block rounded-full bg-blush px-3 py-1 text-xs font-bold">
              {m.date}
            </span>
            <p className="font-body leading-relaxed">{m.text}</p>
          </div>
        </div>
      ))}

      <h3 className="mb-6 text-center font-display text-2xl">Little Things I Love About You</h3>
      <div className="grid grid-cols-2 gap-4">
        {data.loves.map((l, i) => (
          <motion.button
            key={l}
            initial={{ rotate: ((i % 3) - 1) * 3 }}
            whileTap={{ scale: 1.08, rotate: 0 }}
            className={`h-28 p-3 font-hand text-2xl leading-tight shadow-md ${
              i % 2 ? "bg-kraft" : "bg-blush"
            }`}
          >
            {l}
          </motion.button>
        ))}
      </div>

      <div className="mt-14 rounded-2xl border-2 border-wine bg-white px-5 py-7 text-center">
        <p className="font-display text-2xl leading-snug">
          Happy 25th Birthday, {data.name}. Here’s to every chapter ahead.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button className="btn w-full" onClick={celebrate}>
            Celebrate Again
          </button>
          <button
            className="w-full rounded-full border-2 border-wine px-6 py-3 font-bold text-wine"
            onClick={() => go(0)}
          >
            Replay from the Start
          </button>
        </div>
      </div>
    </section>
  );
}

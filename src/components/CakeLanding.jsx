import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import confetti from "canvas-confetti";
import data from "../data/birthdayData";
import { useConfig } from "../hooks/useConfig";

const CONFETTI_COLORS = ["#F4C95D", "#E5989B", "#FAF6F0", "#b9a0e0", "#7A2E38"];
const MAX_CHANCES = 3;

// Softens the photo's top and bottom edges so it has no visible border.
const PHOTO_MASK =
  "linear-gradient(to bottom, transparent 0%, #000 6%, #000 80%, transparent 100%)";

export default function CakeLanding({ go }) {
  const { config } = useConfig();
  const [showQuiz, setShowQuiz] = useState(false);
  const [answer, setAnswer] = useState("");
  const [chancesLeft, setChancesLeft] = useState(MAX_CHANCES);
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "won" | "forgiven"
  const timer = useRef();

  useEffect(() => {
    const burst = (x) =>
      confetti({
        particleCount: 45,
        angle: x ? 120 : 60,
        spread: 60,
        origin: { x, y: 0.72 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    const hello = setTimeout(() => {
      burst(0);
      burst(1);
    }, 500);
    return () => {
      clearTimeout(hello);
      clearTimeout(timer.current);
    };
  }, []);

  const proceedToSurprise = (delay = 1800) => {
    confetti({
      particleCount: 140,
      spread: 95,
      origin: { y: 0.6 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });
    timer.current = setTimeout(() => go(1), delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== "idle") return;

    const cleaned = answer.trim().toLowerCase();
    if (!cleaned) return;

    const answers = config.question_answers
      .split(",")
      .map((a) => a.trim().toLowerCase());
    if (answers.includes(cleaned)) {
      setStatus("won");
      setFeedback(config.right_text);
      proceedToSurprise(1600);
      return;
    }

    const nextChances = chancesLeft - 1;
    setChancesLeft(nextChances);
    setAnswer("");

    if (nextChances <= 0) {
      setStatus("forgiven");
      setFeedback(config.wrong_text);
      proceedToSurprise(2200);
    } else {
      setFeedback(
        `Nope! ${nextChances} ${nextChances === 1 ? "chance" : "chances"} left`
      );
    }
  };

  return (
    <section
      className="relative isolate mx-auto flex h-[100svh] min-h-[640px] w-full max-w-[430px] flex-col items-center justify-between overflow-hidden px-6 pb-20 pt-14 text-center"
      style={{
        background:
          "linear-gradient(to bottom, #F8D9CF 0%, #FDEFE6 24%, #FDEFE6 58%, #E8C4C4 78%, #7A2E38 100%)",
      }}
    >
      {/* Multiply drops the photo's white backdrop into the page colour.
          The blend mode must stay on the animated element itself. */}
      <motion.img
        src={`${import.meta.env.BASE_URL}images/girl_image.jpg`}
        alt={data.fullName}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute inset-x-0 top-[19%] h-[64%] w-full object-cover object-center"
        style={{
          mixBlendMode: "multiply",
          maskImage: PHOTO_MASK,
          WebkitMaskImage: PHOTO_MASK,
        }}
      />

      {/* Fades the lower part of the photo into the dark button area */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
        style={{
          background:
            "linear-gradient(to top, #0E1320 0%, rgba(14,19,32,0.96) 26%, rgba(74,28,42,0.72) 52%, rgba(122,46,56,0.25) 78%, transparent 100%)",
        }}
      />

      <motion.h1
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-wine"
      >
        <span className="block font-display text-2xl">{config.landing_title}</span>
        <span className="block font-hand text-7xl font-bold leading-[0.95]">
          {config.landing_name}
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 flex w-full flex-col items-center"
      >
        <div className="relative flex w-full max-w-[260px] items-center justify-center">
          {/* Soft pulsing ring to draw attention */}
          <motion.span
            aria-hidden
            animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold"
          />
          <motion.button
            onClick={() => setShowQuiz(true)}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileTap={{ scale: 0.94 }}
            className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gold px-8 py-4 text-lg font-bold text-night shadow-[0_0_35px_rgba(244,201,93,0.55)]"
          >
            {/* Subtle shimmer sweep */}
            <motion.span
              aria-hidden
              animate={{ x: ["-120%", "220%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
            <span className="relative">{config.surprise_button}</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative inline-flex"
            >
              <ArrowRight size={19} />
            </motion.span>
          </motion.button>
        </div>
      </motion.div>

      {/* Surprise Quiz Modal */}
      <AnimatePresence>
        {showQuiz && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-night/75 px-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              className="relative w-full max-w-[350px] rounded-3xl border border-gold/40 bg-cream p-6 text-center text-ink shadow-2xl"
            >
              {status === "idle" && (
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setShowQuiz(false)}
                  className="absolute right-4 top-4 rounded-full p-1.5 text-wine/60 transition hover:bg-wine/10 hover:text-wine"
                >
                  <X size={18} />
                </button>
              )}

              <p className="mt-2 font-display text-lg font-semibold leading-snug text-wine">
                {config.question_title}
              </p>

              {status === "idle" ? (
                <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer..."
                    autoFocus
                    className="w-full rounded-2xl border-2 border-blush bg-white px-4 py-3 text-center text-base text-ink outline-none transition focus:border-wine"
                  />

                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-wine/75">
                    <span>Chances left:</span>
                    <span className="rounded-full bg-wine/10 px-2.5 py-0.5 text-wine">
                      {chancesLeft} / {MAX_CHANCES}
                    </span>
                  </div>

                  {feedback && (
                    <p className="text-sm font-medium text-wine">{feedback}</p>
                  )}

                  <button
                    type="submit"
                    className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-6 py-3.5 font-bold text-cream shadow-md transition active:scale-95"
                  >
                    Check Answer
                    <ArrowRight size={17} />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-5 rounded-2xl bg-blush/30 px-4 py-5"
                >
                  <p className="font-hand text-3xl font-bold text-wine">
                    {feedback}
                  </p>
                  <p className="mt-2 text-xs text-ink/70">
                    Opening your surprise...
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Fingerprint } from "lucide-react";
import DOMPurify from "dompurify";
import data from "../data/birthdayData";
import { useConfig } from "../hooks/useConfig";

const SCAN_MS = 1200;
const OPEN_MS = 2300;
const HEART_COLORS = ["#C96F7E", "#E5989B", "#7A2E38", "#F4C95D", "#fff"];

const HINTS = {
  sealed: "Touch the fingerprint to open",
  scanning: "Checking if it's really you...",
  open: "It's you, my love!",
};

function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 22 }, (_, i) => (
        <Heart
          key={i}
          className="heart-rise"
          size={12 + ((i * 7) % 20)}
          fill="currentColor"
          strokeWidth={0}
          style={{
            left: `${(i * 37) % 96}%`,
            color: HEART_COLORS[i % HEART_COLORS.length],
            animationDuration: `${8 + (i % 6)}s`,
            animationDelay: `${-((i * 1.7) % 13)}s`,
          }}
        />
      ))}
    </div>
  );
}

function HeartBurst() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-10">
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const distance = 110 + (i % 3) * 35;
        return (
          <motion.span
            key={i}
            className="absolute -ml-2.5 -mt-2.5"
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              scale: 1,
              opacity: 0,
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Heart
              size={20}
              fill={HEART_COLORS[i % HEART_COLORS.length]}
              strokeWidth={0}
            />
          </motion.span>
        );
      })}
    </div>
  );
}

function Flower({ x, y, r, color }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          r={r * 0.62}
          cy={-r * 0.68}
          fill={color}
          stroke="#fff"
          strokeOpacity=".5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r={r * 0.42} fill="#F4C95D" />
    </g>
  );
}

function Leaf({ x, y, rotate }) {
  return (
    <path
      d="M0 0 Q9 -11 0 -26 Q-9 -11 0 0"
      fill="#8FA58A"
      transform={`translate(${x} ${y}) rotate(${rotate})`}
    />
  );
}

function Envelope({ stage, cardText, onOpen }) {
  const open = stage === "open";
  const scanning = stage === "scanning";
  return (
    <div
      className="relative h-[230px] w-full max-w-[340px]"
      style={{
        perspective: 1000,
        filter: "drop-shadow(0 22px 28px rgba(122,46,56,.35))",
      }}
    >
      {/* Back panel */}
      <div className="absolute inset-0 rounded-xl bg-[#A84B5B]" />

      {/* Letter that slides out */}
      <motion.div
        className="absolute inset-x-5 top-3 h-[195px] rounded-lg border border-gold/60 bg-[#fffdf8] pt-6 text-center"
        style={{ zIndex: 2 }}
        initial={false}
        animate={{ y: open ? -80 : 0 }}
        transition={{ delay: open ? 0.75 : 0, duration: 0.9 }}
      >
        <p className="font-hand text-4xl font-bold text-wine">{cardText}</p>
        <Heart className="mx-auto mt-2 text-rose" size={24} fill="currentColor" />
      </motion.div>

      {/* Front pocket */}
      <svg
        aria-hidden
        viewBox="0 0 340 230"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ zIndex: 3 }}
      >
        <defs>
          <clipPath id="envelope-shape">
            <rect width="340" height="230" rx="12" />
          </clipPath>
          <linearGradient id="pocket" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3BDBD" />
            <stop offset="1" stopColor="#E5989B" />
          </linearGradient>
        </defs>
        <g clipPath="url(#envelope-shape)">
          <path d="M0 0 L172 126 L0 230Z" fill="#E9A6A9" />
          <path d="M340 0 L168 126 L340 230Z" fill="#E9A6A9" />
          <path
            d="M0 230 L155 112 Q170 102 185 112 L340 230Z"
            fill="url(#pocket)"
            stroke="#F4C95D"
            strokeWidth="1.5"
          />
          <Leaf x={52} y={204} rotate={55} />
          <Leaf x={22} y={178} rotate={5} />
          <Leaf x={288} y={204} rotate={-55} />
          <Leaf x={318} y={178} rotate={-5} />
          <Flower x={22} y={203} r={18} color="#FFF1E6" />
          <Flower x={50} y={217} r={13} color="#C96F7E" />
          <Flower x={318} y={203} r={18} color="#FFF1E6" />
          <Flower x={290} y={217} r={13} color="#C96F7E" />
        </g>
      </svg>
      <p
        className="absolute inset-x-0 bottom-3 text-center font-hand text-xl font-bold text-wine"
        style={{ zIndex: 3 }}
      >
        with all my love
      </p>

      {/* Flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[140px]"
        style={{ originY: 0 }}
        initial={{ zIndex: 4 }}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 4 }}
        transition={{ duration: 0.7, zIndex: { delay: 0.35, duration: 0 } }}
      >
        <svg
          aria-hidden
          viewBox="0 0 340 140"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <pattern id="tiny-hearts" width="34" height="30" patternUnits="userSpaceOnUse">
              <path
                d="M12 18 C4 12 5 6 9 6 Q11 6 12 9 Q13 6 15 6 C19 6 20 12 12 18Z"
                fill="#fff"
                opacity=".3"
              />
            </pattern>
          </defs>
          {["#D67F8A", "url(#tiny-hearts)"].map((fill) => (
            <path
              key={fill}
              d="M12 1 H328 Q340 1 334 9 L186 130 Q170 142 154 130 L6 9 Q0 1 12 1Z"
              fill={fill}
              stroke="#F4C95D"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </motion.div>

      {/* Fingerprint seal */}
      <motion.div
        className="absolute left-1/2 top-1/2 -ml-12 -mt-12 h-24 w-24"
        style={{ zIndex: 5, pointerEvents: open ? "none" : "auto" }}
        initial={false}
        animate={{ opacity: open ? 0 : 1, scale: open ? 1.5 : 1 }}
        transition={{ duration: 0.35 }}
      >
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute inset-0 rounded-full border-2 border-gold"
            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
            transition={{ duration: 2, delay: i, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
        <motion.button
          type="button"
          aria-label="Touch the fingerprint to open your letter"
          onClick={onOpen}
          disabled={stage !== "sealed"}
          whileTap={{ scale: 0.92 }}
          className="relative flex h-full w-full touch-manipulation items-center justify-center overflow-hidden rounded-full border-[3px] border-gold text-[#FFE3B0]"
          style={{
            background: "radial-gradient(at 35% 28%, #B4525F, #7A2E38 60%, #511B24)",
            boxShadow: scanning
              ? "0 0 34px 8px rgba(244,201,93,.8)"
              : "0 6px 18px rgba(80,25,35,.5)",
          }}
        >
          <Fingerprint size={58} strokeWidth={1.5} />
          {scanning && (
            <motion.span
              aria-hidden
              className="absolute inset-x-2 top-0 h-[3px] rounded-full bg-gold shadow-[0_0_12px_4px_#F4C95D]"
              animate={{ y: [12, 78, 12] }}
              transition={{ duration: SCAN_MS / 1000, ease: "easeInOut" }}
            />
          )}
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function LoveLetter({ go }) {
  const { config } = useConfig();
  const [stage, setStage] = useState("sealed"); // sealed | scanning | open | read
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const startOpening = () => {
    if (stage !== "sealed") return;
    setStage("scanning");
    navigator.vibrate?.(40);
    timers.current = [
      setTimeout(() => setStage("open"), SCAN_MS),
      setTimeout(() => setStage("read"), SCAN_MS + OPEN_MS),
    ];
  };

  return (
    <section
      className="relative isolate mx-auto flex min-h-[100svh] w-full max-w-[430px] items-center justify-center overflow-hidden px-5 pb-24 pt-20"
      style={{
        background:
          "radial-gradient(circle at 50% 48%, #FFF6EF 0%, transparent 55%), linear-gradient(to bottom, #F8D9CF, #F3C6C6 60%, #E5989B)",
      }}
    >
      <FloatingHearts />
      <AnimatePresence mode="wait">
        {stage !== "read" ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 1.06 }}
            className="relative flex w-full flex-col items-center text-center text-wine"
          >
            <motion.div animate={{ opacity: stage === "open" ? 0 : 1 }} className="mb-12">
              <p className="font-display text-lg">{config.envelope_intro}</p>
              <h2 className="font-hand text-6xl font-bold leading-none">{config.envelope_title}</h2>
            </motion.div>
            <div className="relative flex w-full justify-center">
              <Envelope
                stage={stage}
                cardText={config.envelope_card_text}
                onOpen={startOpening}
              />
              {stage === "open" && <HeartBurst />}
            </div>
            <p role="status" className="mt-10 font-hand text-2xl font-bold">
              {HINTS[stage]}
            </p>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative w-full rounded-2xl border border-gold/60 bg-[#fffdf8] px-5 py-7 font-body text-base leading-[1.75] shadow-xl"
          >
            <p className="text-right font-hand text-xl">{data.letterDate}</p>
            <h2 className="mb-5 mt-2 font-display text-2xl text-wine">
              {config.letter_greeting}
            </h2>
            <div
              className="letter-body drop-cap break-words"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(config.letter_body) }}
            />
            <div aria-hidden className="my-6 flex items-center justify-center gap-2 text-rose">
              <Heart size={14} fill="currentColor" />
              <Heart size={24} fill="currentColor" className="text-wine" />
              <Heart size={14} fill="currentColor" />
            </div>
            <p className="whitespace-pre-line text-right font-hand text-3xl leading-tight">
              {config.letter_regards}
            </p>
            <button className="btn mt-7 w-full font-sans" onClick={() => go(2)}>
              Explore Our Gallery →
            </button>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}

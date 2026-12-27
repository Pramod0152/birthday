import { useState, useEffect } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Sparkles, Mail, Images } from "lucide-react";
import CakeLanding from "./components/CakeLanding";
import LoveLetter from "./components/LoveLetter";
import Gallery from "./pages/Gallery";
import MusicToggle from "./components/MusicToggle";
import { useConfig } from "./hooks/useConfig";
const pages = [CakeLanding, LoveLetter, Gallery],
  icons = [Sparkles, Mail, Images],
  names = ["Home", "Letter", "Gallery"];
export default function App() {
  const [page, setPage] = useState(0),
    [max, setMax] = useState(0);
  const { loading } = useConfig();
  const go = (n) => {
    setPage(n);
    setMax((m) => Math.max(m, n));
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  // Wait for the saved text so she never sees the default text flash first.
  if (loading) return <main className="min-h-screen bg-[#FDEFE6]" />;
  const Page = pages[page];
  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`min-h-screen overflow-x-hidden transition-colors duration-1000 ${
          page ? "paper" : "bg-night"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Page go={go} />
          </motion.div>
        </AnimatePresence>
      </main>
      {max > 0 && (
        <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 flex gap-1 rounded-full bg-white/90 p-1 shadow-lg">
          {names.slice(0, max + 1).map((n, i) => {
            const I = icons[i];
            return (
              <button
                key={n}
                aria-label={n}
                title={n}
                onClick={() => go(i)}
                className={`rounded-full p-3 ${
                  i === page ? "bg-wine text-cream" : ""
                }`}
              >
                <I size={18} />
              </button>
            );
          })}
        </nav>
      )}
      <MusicToggle />
    </MotionConfig>
  );
}

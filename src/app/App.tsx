import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Background } from "./components/Background";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { WAModal } from "./components/WAModal";
import { QRModal } from "./components/QRModal";

type Page = "home" | "about" | "contact";
type Modal = null | "wa" | "qr";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<Modal>(null);

  const handleNavigate = (p: Page) => {
    setPage(p);
    setMenuOpen(false);
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-100 overflow-hidden">
      <div className="relative w-full max-w-[420px] h-full max-h-[920px] bg-white overflow-hidden shadow-xl">
        <Background />
        <Navbar
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((v) => !v)}
          onNavigate={handleNavigate}
        />

        <div className="absolute inset-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            {page === "home" && (
              <HomePage key="home" onOrder={() => setModal("wa")} />
            )}
            {page === "about" && <AboutPage key="about" />}
            {page === "contact" && <ContactPage key="contact" />}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {modal === "wa" && (
            <WAModal
              key="wa"
              onClose={() => setModal(null)}
              onShowQR={() => setModal("qr")}
            />
          )}
          {modal === "qr" && (
            <QRModal
              key="qr"
              onClose={() => setModal(null)}
              onBack={() => setModal("wa")}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

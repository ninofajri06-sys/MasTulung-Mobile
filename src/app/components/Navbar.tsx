import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (page: "home" | "about" | "contact") => void;
}

export function Navbar({ menuOpen, onToggleMenu, onNavigate }: NavbarProps) {
  return (
    <>
      {/* Navbar bar */}
      <div className="absolute top-0 left-0 right-0 bg-white h-[76px] border-b border-[#E5E5E5] z-30">
        {/* Hamburger / X button */}
        <button
          onClick={onToggleMenu}
          className="absolute left-[24px] top-1/2 -translate-y-1/2 p-2 w-[40px] h-[40px] flex items-center justify-center"
          aria-label="Menu"
        >
          <div className="relative w-[32px] h-[22px]">
            <motion.span
              className="absolute left-0 top-0 h-[3px] w-[32px] bg-[#272727] rounded-sm origin-center"
              animate={menuOpen
                ? { top: "50%", rotate: 45, y: "-50%" }
                : { top: "0%", rotate: 0, y: "0%" }
              }
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] w-[32px] bg-[#272727] rounded-sm origin-center"
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="absolute left-0 bottom-0 h-[3px] w-[32px] bg-[#272727] rounded-sm origin-center"
              animate={menuOpen
                ? { bottom: "50%", rotate: -45, y: "50%" }
                : { bottom: "0%", rotate: 0, y: "0%" }
              }
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
          </div>
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 font-bold text-[20px]">
          <span className="text-[#4A90E2]">MasTulung</span>
        </div>
      </div>

      {/* Dropdown menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 154, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-[76px] left-0 right-0 bg-white overflow-hidden z-20 border-b border-[#E5E5E5]"
          >
            {[
              { label: "About Us", action: () => onNavigate("about") },
              { label: "Layanan", action: () => onNavigate("home") },
              { label: "Testimoni", action: () => onNavigate("home") },
            ].map((item, i) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.06, duration: 0.2, ease: "easeOut" }}
                onClick={() => { item.action(); onToggleMenu(); }}
                className="block w-full text-left pl-[63px] pr-4 h-[51px] text-[#272727] text-[24px] font-normal font-['Roboto',sans-serif] hover:bg-gray-50 transition-colors"
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/public/Gemini2.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="w-full bg-black text-white"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Image
            src={Logo}
            width={56}
            height={56}
            alt="RPM Workshop"
            priority
          />
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-widest text-gray-400">
              Taller y repuestos
            </p>
            <h1 className="text-lg font-semibold tracking-wide">
              RPM WORKSHOP
            </h1>
          </div>
        </motion.div>

        {/* Menu desktop */}
        <nav className="hidden md:flex">
          <ul className="flex gap-8 text-sm font-medium">
            {["Catálogo", "Contacto"].map((item) => (
              <motion.li
                key={item}
                whileHover={{ y: -2 }}
                className="cursor-pointer transition hover:text-gray-300"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Botón móvil */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
          aria-label="Abrir menú"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-6 bg-white"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-0.5 w-6 bg-white"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-6 bg-white"
          />
        </button>
      </div>

      {/* Menu móvil animado */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-gray-800"
          >
            <ul className="flex flex-col items-center gap-6 py-6 text-sm">
              {["Catálogo", "Contacto"].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="cursor-pointer transition hover:text-gray-300"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

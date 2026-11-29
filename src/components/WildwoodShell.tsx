"use client";

import React, { useState } from "react";
import { FilmGrain } from "./FilmGrain";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function WildwoodShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="wildwood-page">
      <Navbar
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}
        onClose={() => setMenuOpen(false)}
      />
      <main
        style={{ width: "100%", display: "flex", flexDirection: "column" }}
        inert={menuOpen ? true : undefined}
      >
        {children}
      </main>
      <Footer inert={menuOpen} />
      <FilmGrain intensity={0.22} />
    </div>
  );
}

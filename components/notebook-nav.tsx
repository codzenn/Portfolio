"use client";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const pages = [["About", "about"], ["Projects", "project"], ["Experience", "experience"], ["Writing", "writing"]];

export function NotebookNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (open && e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return <header className="nav paper">
    <a href="#top" className="brand" onClick={() => setOpen(false)}>{"{peeyush.kumar}"}</a>
    <nav id="pages" aria-label="Notebook pages" className={open ? "open" : ""}>
      {pages.map(([label,id]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a href="#contact" className="button mini" onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight size={17}/></a>
    <button ref={toggle} className="menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="pages" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

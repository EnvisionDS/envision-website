"use client";

import { useEffect } from "react";
import { initNav } from "@/lib/client/nav";

// Starts the nav bar's behaviour (lib/client/nav.js) once the page is on screen, once per page load.
let started = false;

export default function NavScript() {
  useEffect(() => {
    if (started) return;
    started = true;
    initNav();
  }, []);
  return null;
}

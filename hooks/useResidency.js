"use client";
import { useState, useEffect } from "react";

export function useResidency() {
  const [state, setState] = useState({ isUS: false, isLoaded: false });

  useEffect(() => {
    const read = () => {
      const accepted = sessionStorage.getItem("disclaimerAccepted") === "true";
      const residency = sessionStorage.getItem("disclaimerResidency");
      const isUS = accepted && residency === "us";
      if (isUS) document.documentElement.setAttribute("data-residency", "us");
      else document.documentElement.removeAttribute("data-residency");
      setState({ isUS, isLoaded: true });
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  return state;
}

import { useEffect } from "react";
import { useLocation } from "react-router";
import { Coba } from "../components/home/Coba.tsx";
import { Ingat } from "../components/home/Ingat.tsx";
import { Pekan } from "../components/home/Pekan.tsx";
import { Peta } from "../components/home/Peta.tsx";
import { Shelf } from "../components/home/Shelf.tsx";
import { subjects } from "../content/subjects.ts";

export function HomePage() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.(); }, [hash]);

  return (
    <>
      <Shelf subjects={subjects} />
      <Peta />
      <Coba subjects={subjects} />
      <Pekan subjects={subjects} />
      <Ingat />
    </>
  );
}

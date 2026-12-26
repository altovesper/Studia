import { Link, NavLink } from "react-router";
import { Search } from "../components/Search.tsx";

const NAV = [
  { to: "/", label: "Belajar", end: true },
  { to: "/progres", label: "Rapor", end: false },
] as const;

export function Header() {
  return (
    <header className="border-b border-line bg-sheet">
      <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2.5 py-3 md:grid-cols-[1fr_minmax(0,560px)_1fr]">
        <Link to="/" className="justify-self-start" aria-label="Studia, ke beranda">
          <img src="/studia.svg" alt="" width={138} height={44} className="h-11 w-auto" />
        </Link>
        <div className="order-last col-span-2 md:order-none md:col-span-1"><Search /></div>
        <nav aria-label="Utama" className="flex gap-1 justify-self-end">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => `grid min-h-11 place-items-center rounded-lg px-3.5 font-semibold ${isActive ? "bg-tint text-pen" : "hover:bg-paper"}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

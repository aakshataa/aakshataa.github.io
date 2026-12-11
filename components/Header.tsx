import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="top">
      <Link className="logo" href="/" aria-label="Akshata Kulkarni, home">AK</Link>
      <nav aria-label="Main">
        <Link href="/#dev">Dev</Link>
        <Link href="/#about">About</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}

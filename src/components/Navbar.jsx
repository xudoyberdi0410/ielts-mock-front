// Presentational Navbar component
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold">IELTS Mock</Link>
          <Link href="/results" className="opacity-80 hover:opacity-100">Results</Link>
          <Link href="/admin" className="opacity-80 hover:opacity-100">Admin</Link>
        </div>
     </nav>
    </header>
  );
}

import { Trophy, Newspaper, Circle, BarChart3, Users, Calendar } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <Circle className="h-6 w-6 text-blue-500 fill-blue-500" />
          <Link href="/" className="text-xl font-bold">
            NBA Daily
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-blue-500 transition-colors">
            News
          </Link>
          <Link href="/scores" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Scores
          </Link>
          <Link href="/stats" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Stats
          </Link>
          <Link href="/standings" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Standings
          </Link>
          <Link href="/teams" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Teams
          </Link>
        </nav>
      </div>
    </header>
  );
}

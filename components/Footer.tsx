import { Circle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t py-6">
      <div className="container flex flex-col items-center justify-between gap-2 md:flex-row">
        <div className="flex items-center gap-2">
          <Circle className="h-5 w-5 text-blue-500 fill-blue-500" />
          <span className="font-semibold">NBA Daily</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 NBA Daily
        </p>
      </div>
    </footer>
  );
}

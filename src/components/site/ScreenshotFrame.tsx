import { cn } from "@/lib/utils";

/** A real product screenshot in a simple browser-style frame. */
const ScreenshotFrame = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <figure className={cn("overflow-hidden rounded-lg border bg-white shadow-sm", className)}>
    <div className="flex items-center gap-1.5 border-b bg-muted px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
    </div>
    <img src={src} alt={alt} className="block w-full" loading="lazy" />
  </figure>
);

export default ScreenshotFrame;

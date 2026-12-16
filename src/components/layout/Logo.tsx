import logo from "../../../assets/logo.png";
import { cn } from "@/lib/utils";

const Logo = ({ inverted = false, className }: { inverted?: boolean; className?: string }) => (
  <span className={cn("flex items-center gap-2.5", className)}>
    <img src={logo} alt="" className="h-9 w-9" width={36} height={36} />
    <span className="flex flex-col leading-none">
      <span className={cn("font-display text-lg font-extrabold tracking-tight", inverted ? "text-white" : "text-navy")}>
        Debsploit
      </span>
      <span
        className={cn(
          "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em]",
          inverted ? "text-white/60" : "text-muted-foreground",
        )}
      >
        Solutions Ltd
      </span>
    </span>
  </span>
);

export default Logo;

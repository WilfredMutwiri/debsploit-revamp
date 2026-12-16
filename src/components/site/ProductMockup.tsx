import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { cn } from "@/lib/utils";

type Props = {
  icon: IconDefinition;
  title: string;
  stats: string[];
  className?: string;
  /** Hide the sidebar for narrow placements. */
  compact?: boolean;
};

/**
 * Abstract, data-free illustration of a product dashboard.
 * Used until real screenshots (with fictional sample data) are added in src/data/site.ts.
 */
const ProductMockup = ({ icon, title, stats, className, compact = false }: Props) => (
  <div
    className={cn("overflow-hidden rounded-md border bg-white shadow-sm", className)}
    role="img"
    aria-label={`Illustration of the ${title} dashboard`}
  >
    <div className="flex items-center gap-1.5 border-b bg-muted px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      <span className="ml-3 h-5 flex-1 rounded-md bg-white" />
    </div>
    <div className="flex">
      <div className={cn("hidden w-36 shrink-0 space-y-2 border-r bg-navy p-3", !compact && "sm:block")}>
        <div className="mb-4 flex items-center gap-2 text-white">
          <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5 text-white/70" />
          <span className="h-2 w-14 rounded bg-white/70" />
        </div>
        {[70, 55, 80, 60, 50].map((w, i) => (
          <div key={i} className={cn("flex items-center gap-2 rounded-md px-2 py-1.5", i === 0 && "bg-white/10")}>
            <span className="h-2 w-2 rounded-sm bg-white/40" />
            <span className="h-1.5 rounded bg-white/30" style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-4 p-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold text-navy">{title}</span>
          <span className="h-6 w-20 rounded-md bg-primary" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <div key={s} className="rounded-lg border p-3">
              <p className="truncate text-[10px] font-medium text-muted-foreground">{s}</p>
              <span
                className={cn("mt-2 block h-3 rounded", "bg-primary/60")}
                style={{ width: `${50 + i * 12}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex h-24 items-end gap-1.5 rounded-lg border p-3">
          {[40, 55, 35, 65, 50, 75, 60, 85, 70, 90, 78, 95].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-primary/70" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="space-y-2">
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex items-center gap-3 rounded-md border px-3 py-2">
              <span className="h-5 w-5 rounded-full bg-muted" />
              <span className="h-1.5 flex-1 rounded bg-muted" />
              <span className={cn("h-4 w-12 rounded-full", "bg-slate-100")} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default ProductMockup;

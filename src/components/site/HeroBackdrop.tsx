import { useState } from "react";
import type { HeroImage } from "@/data/site";

/**
 * Full-bleed background photo for hero sections, with a flat navy overlay for legible text.
 * Renders nothing if the image is missing or fails to load (the section's navy shows instead).
 */
const HeroBackdrop = ({ image }: { image?: HeroImage }) => {
  const [failed, setFailed] = useState(false);
  if (!image?.src || failed) return null;

  return (
    <div aria-hidden className="absolute inset-0">
      <img
        src={image.src}
        alt=""
        onError={() => setFailed(true)}
        decoding="async"
        className="h-full w-full object-cover"
        style={{ objectPosition: image.position ?? "center" }}
      />
      <div className="absolute inset-0 bg-navy/80" />
    </div>
  );
};

export default HeroBackdrop;

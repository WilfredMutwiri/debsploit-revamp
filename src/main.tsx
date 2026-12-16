import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import App from "./App.tsx";
import { initAnalytics } from "./lib/analytics";
import "./index.css";

// Styles are imported above, so stop Font Awesome injecting them at runtime (avoids icon flash).
config.autoAddCss = false;

initAnalytics();

createRoot(document.getElementById("root")!).render(<App />);

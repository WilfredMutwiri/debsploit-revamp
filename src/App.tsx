import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "@/components/layout/SiteLayout";
import Home from "./pages/Home";
import Software from "./pages/Software";
import ProductPage from "./pages/ProductPage";
import ITServices from "./pages/ITServices";
import Projects from "./pages/Projects";
import AboutContact from "./pages/AboutContact";
import { PrivacyPolicy, TermsOfService } from "./pages/Legal";
import NotFound from "./pages/NotFound";

const App = () => (
  <TooltipProvider>
    <Sonner position="top-center" richColors />
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/software" element={<Software />} />
          <Route path="/software/:slug" element={<ProductPage />} />
          <Route path="/it-services" element={<ITServices />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<AboutContact />} />
          <Route path="/about" element={<Navigate to="/contact" replace />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingCart } from "@/components/FloatingCart";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navigation } from "@/components/Navigation";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { AboutPage } from "@/pages/AboutPage";
import { CocktailsPage } from "@/pages/CocktailsPage";
import { HomePage } from "@/pages/HomePage";
import { MenuPage } from "@/pages/MenuPage";
import { NotFound } from "@/pages/NotFound";
import { ReservationPage } from "@/pages/ReservationPage";

function App() {
  const [queryClient] = useState(() => new QueryClient());
  const [loading, setLoading] = useState(true);
  const handleLoadingComplete = useCallback(() => setLoading(false), []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider delayDuration={200}>
        <CartProvider>
          <CustomCursor />
          {loading ? <LoadingScreen onComplete={handleLoadingComplete} /> : null}
          <BrowserRouter>
            <div className="flex min-h-screen flex-col">
              <Navigation />
              <FloatingCart />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/cocktails" element={<CocktailsPage />} />
                  <Route path="/a-propos" element={<AboutPage />} />
                  <Route path="/reservation" element={<ReservationPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

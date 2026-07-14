"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const LayoutContext = createContext();

export function LayoutProvider({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Initialize AOS
  useEffect(() => {
    import("aos").then((AOSModule) => {
      const AOS = AOSModule.default || AOSModule;
      AOS.init({
        duration: 800,
        once: true,
        easing: "ease-out",
        offset: 100,
      });
    });
  }, []);

  // Refresh AOS when route changes
  useEffect(() => {
    import("aos").then((AOSModule) => {
      const AOS = AOSModule.default || AOSModule;
      AOS.refresh();
    });
  }, [pathname]);

  // Determine if the current route is premium
  const isPremium = pathname === "/premium" || pathname.startsWith("/premium/");
  
  const [isPreloading, setIsPreloading] = useState(false);
  const [loaderTheme, setLoaderTheme] = useState("normal"); // "normal" or "gold"

  // Trigger preloader on initial page load or router navigation
  const triggerNavigation = (targetPath) => {
    const isGoingPremium = targetPath === "/premium" || targetPath.startsWith("/premium/");
    setLoaderTheme(isGoingPremium ? "gold" : "normal");
    setIsPreloading(true);

    // Route transition halfway through the preloader animation
    setTimeout(() => {
      router.push(targetPath);
    }, 1000);

    // Fade out preloader after transition
    setTimeout(() => {
      setIsPreloading(false);
    }, 2200);
  };

  const togglePremium = () => {
    if (isPremium) {
      triggerNavigation("/");
    } else {
      triggerNavigation("/premium");
    }
  };

  return (
    <LayoutContext.Provider
      value={{
        isPremium,
        isPreloading,
        loaderTheme,
        togglePremium,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error("useLayout must be used within a LayoutProvider");
  }
  return context;
}

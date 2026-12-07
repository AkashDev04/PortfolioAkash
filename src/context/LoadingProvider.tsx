import {
  createContext,
  PropsWithChildren,
  useContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import Loading from "../components/Loading";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => {
    // Skip loading on mobile
    if (window.innerWidth <= 1024) return false;
    return true;
  });
  const [loading, updateLoading] = useState(0);
  const setLoading = useCallback((percent: number) => updateLoading(previous => Math.max(previous, Math.min(100, percent))), []);

  const value = {
    isLoading,
    setIsLoading,
    setLoading,
  };
  useEffect(() => {
    // Auto-start animations on mobile since there's no 3D model
    if (window.innerWidth <= 1024) {
      import("../components/utils/initialFX").then((module) => {
        if (module.initialFX) {
          setTimeout(() => {
            if (document.querySelector(".landing-section")) module.initialFX();
          }, 100);
        }
      });
    }
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 1024) return;
    const timer = window.setTimeout(() => setLoading(100), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};

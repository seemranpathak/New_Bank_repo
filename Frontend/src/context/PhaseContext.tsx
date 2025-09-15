import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface PhaseContextType {
  phase: number;
  setPhase: (phase: number) => void;
  authId: string | null;
  setAuthId: (id: string | null) => void;
}

const PhaseContext = createContext<PhaseContextType | undefined>(undefined);

export const PhaseProvider = ({ children }: { children: ReactNode }) => {
  const [phase, setPhase] = useState<number>(() => Number(localStorage.getItem("phase")) || 1);
  const [authId, setAuthId] = useState<string | null>(() => localStorage.getItem("authId"));

 useEffect(() => {
    localStorage.setItem("authId", authId ?? "");
  }, [authId]);

  return (
    <PhaseContext.Provider value={{ phase, setPhase, authId, setAuthId }}>
      {children}
    </PhaseContext.Provider>
  );
};

export const usePhaseContext = () => {
  const context = useContext(PhaseContext);
  if (!context) throw new Error("usePhaseContext must be used inside PhaseProvider");
  return context;
};

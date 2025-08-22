import { createContext, useContext, useState, useEffect } from "react";

const PhaseContext = createContext();

export const PhaseProvider = ({ children }) => {
  const [phase, setPhase] = useState(() => Number(localStorage.getItem("phase")) || 1);
  const [authId, setAuthId] = useState(null);

  useEffect(() => {
    localStorage.setItem("phase", phase);
  }, [phase]);

  return (
    <PhaseContext.Provider value={{ phase, setPhase, authId, setAuthId }}>
      {children}
    </PhaseContext.Provider>
  );
};

export const usePhaseContext = () => useContext(PhaseContext);

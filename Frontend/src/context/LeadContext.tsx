import { createContext, useContext, useState, ReactNode } from "react";
import { Lead } from "../components/leads/ViewLead";

interface LeadContextType {
  lead: Lead | null;
  setLead: (lead: Lead | null) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export const LeadProvider = ({ children }: { children: ReactNode }) => {
  const [lead, setLeadState] = useState<Lead | null>(() => {
    const stored = localStorage.getItem("lead");
    return stored ? JSON.parse(stored) : null;
  });

  const [activeTab, setActiveTabState] = useState<string>(() => {
    return localStorage.getItem("activeTab") || "lead";
  });

  const setLead = (lead: Lead | null) => {
    if (lead) localStorage.setItem("lead", JSON.stringify(lead));
    else localStorage.removeItem("lead");
    setLeadState(lead);
  };

  const setActiveTab = (tab: string) => {
    localStorage.setItem("activeTab", tab);
    setActiveTabState(tab);
  };

  return (
    <LeadContext.Provider value={{ lead, setLead, activeTab, setActiveTab }}>
      {children}
    </LeadContext.Provider>
  );
};

export const useLeadContext = () => {
  const context = useContext(LeadContext);
  if (!context) throw new Error("useLeadContext must be used within LeadProvider");
  return context;
};

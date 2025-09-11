import { createContext, useContext, useState, ReactNode } from "react";
import { User } from "../pages/Users/ViewUsersPage";

interface SelectedUserContextType {
  selectedUser: User | null;
  setSelectedUser: (user: User | null) => void;
}

const SelectedUserContext = createContext<SelectedUserContextType | undefined>(undefined);

export function SelectedUserProvider({ children }: { children: ReactNode }) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <SelectedUserContext.Provider value={{ selectedUser, setSelectedUser }}>
      {children}
    </SelectedUserContext.Provider>
  );
}

export function useSelectedUser() {
  const context = useContext(SelectedUserContext);
  if (!context) throw new Error("useSelectedUser must be used inside SelectedUserProvider");
  return context;
}

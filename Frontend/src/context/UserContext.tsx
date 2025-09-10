import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { supabase } from "../supabase";
import { User } from "../pages/Users/ViewUsersPage";

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchLoggedInUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return;

      const { data, error } = await supabase
        .from("Users")
        .select("*")
        .eq("auth_id", session.user.id) // ✅ fetch only logged-in user's row
        .single();

      if (error) {
        console.error("Failed to fetch logged-in user:", error);
        return;
      }

      setUser(data as User);
    }

    fetchLoggedInUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside UserProvider");
  }
  return context;
}

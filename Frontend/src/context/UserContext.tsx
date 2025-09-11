import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { supabase } from "../supabase";
import { User } from "../pages/Users/ViewUsersPage";

interface UserContextType {
  user: User | null;             // Logged-in user (admin/lawyer/bank)
  setUser: (user: User | null) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let listener: any;

    const fetchUser = async () => {
      setIsLoading(true);

      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) {
        console.error(sessionError);
        setUser(null);
        setIsLoading(false);
        return;
      }

      if (!session?.user) {
        // No logged-in user
        setUser(null);
        setIsLoading(false);
        return;
      }

      // Fetch the logged-in user's record
      const { data, error } = await supabase
        .from("Users")
        .select("*")
        .eq("auth_id", session.user.id)
        .single();

      if (error) console.error("Failed to fetch user:", error);
      setUser(data ? (data as User) : null);
      setIsLoading(false);
    };

    fetchUser();

    listener = supabase.auth.onAuthStateChange((_event) => {
      fetchUser();
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider");
  return context;
}

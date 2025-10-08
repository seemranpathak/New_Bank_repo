import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { supabase } from "../supabase"; // adjust path if needed

interface User {
  userid: number;
  name: string;
  email: string;
  usertype: string;
}

interface AuthContextType {
  crntUser: User | null;
  setCurrentUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [crntUser, setCurrentUser] = useState<User | null>(null);


useEffect(() => {
  const fetchUser = async (supabaseUser: any) => {
    if (!supabaseUser) {
      setCurrentUser(null);
      return;
    }

    const { data, error } = await supabase
      .from("Users")
      .select("*")
      .eq("auth_id", supabaseUser.id)
      .maybeSingle();

    if (error || !data) {
      console.error("Failed to fetch user from Users table");
      setCurrentUser(null);
      return;
    }

    setCurrentUser({
      userid: data.userid,
      name: data.name,
      email: data.email,
      usertype: data.usertype,
    });
  };

  // Initial fetch on mount
  supabase.auth.getUser().then(({ data: { user } }) => fetchUser(user));

  // Listen for auth changes (login/logout/switch)
  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    fetchUser(session?.user || null);
  });

  return () => {
    listener.subscription.unsubscribe();
  };
}, []);


  return (
    <AuthContext.Provider value={{ crntUser, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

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
  console.log(crntUser?.name)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const {
          data: { user: supabaseUser },
        } = await supabase.auth.getUser();

        if (!supabaseUser) {
          setCurrentUser(null);
          return;
        }

        // Fetch extra user info from Users table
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
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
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

import { Navigate } from "react-router-dom";
import { useEffect, useState, ReactNode } from "react";
import { supabase } from "../supabase";

interface RMRouteProps {
  children: ReactNode;
}

const RMRoute: React.FC<RMRouteProps> = ({ children }) => {
  const [userType, setUserType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserType = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("Users")
          .select("usertype")
          .eq("auth_id", user.id)
          .single();
        setUserType(data?.usertype || null);
      }
      setLoading(false);
    };
    fetchUserType();
  }, []);

  if (loading) return <div>Loading...</div>;

  // Only allow Relationship-Managers
  return userType?.toLowerCase() === "relationship-manager"
    ? children
    : <Navigate to="/" replace />;
};

export default RMRoute;

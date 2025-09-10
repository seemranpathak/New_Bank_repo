import { useState } from "react";
import UserDetails from "../../components/Users/UserDetails";
import EditUser from "../../components/Users/EditUser";
import { useUser } from "../../context/UserContext";

function UserDetailsPage() {
  const { user, setUser } = useUser();
  const [active, setActive] = useState(false);

  if (!user) return <p>No user selected</p>;

  return (
    <section className="w-[100%] h-[100dbh] bg-white border rounded-xl shadow-lg p-8">
      <div className="flex justify-between">
        {!active && (
          <button
            onClick={() => setUser(null)}
            className="mb-5 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            ← Back
          </button>
        )}
        <button
          onClick={() => setActive(!active)}
          className="m-2 mb-4 px-7 py-2 bg-green-500 rounded hover:bg-green-600"
        >
          {active ? "Back" : "Edit"}
        </button>
      </div>

      {active ? (
        <EditUser
          onDone={(updatedUser) => {
            setUser(updatedUser);
            setActive(false);
          }}
        />
      ) : (
        <UserDetails />
      )}
    </section>
  );
}

export default UserDetailsPage;

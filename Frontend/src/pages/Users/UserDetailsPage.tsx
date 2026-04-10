import { useState } from "react";
import UserDetails from "../../components/Users/UserDetails";
import EditUser from "../../components/Users/EditUser";
import { useSelectedUser } from "../../context/SelectedUserContext";

function UserDetailsPage() {
  const { selectedUser, setSelectedUser } = useSelectedUser(); // ✅ use selected user context
  const [active, setActive] = useState(false);

  if (!selectedUser) return <p>No user selected</p>;

  return (
    <section className="w-full min-h-[100vh] card-theme border rounded-xl shadow-lg p-8   ">
      <div className="flex justify-between">
        {!active && (
          <button
            onClick={() => setSelectedUser(null)} // ✅ clears selected user only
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
        <EditUser setActive={setActive} />
      ) : (
        <UserDetails />
      )}
    </section>
  );
}

export default UserDetailsPage;

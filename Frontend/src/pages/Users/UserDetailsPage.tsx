import { useState } from "react"
import { User } from "./ViewUsersPage"
import UserDetails from "../../components/Users/UserDetails"
import EditUser from "../../components/Users/EditUser"


export interface DetailsPageProps{
  user:User;
  onBack:()=>void;
}


function UserDetailsPage({user, onBack}:DetailsPageProps) {
  const [active, setActive] = useState(false);
  const [currentUser, setCurrentUser] = useState(user);
  const goBack = () => setActive(false);

  return (
    <section className="w-[100%] h-[100dbh] bg-white border rounded-xl shadow-lg p-8">
            <div className="flex justify-between">
        {!active && (
          <button
          onClick={onBack}
          className="mb-5 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >← Back
        </button>
        )}
        <button
         onClick={()=>(active ? goBack() : setActive(true))}
         className="m-2 mb-4 px-7 py-2 bg-green-500 rounded hover:bg-green-600">
          {active ? "Back" : "Edit"}
        </button>
      </div>
        {active ? ( 
          <EditUser user={currentUser} onDone={(updatedUser)=>{
            setCurrentUser(updatedUser)
            setActive(false)
          }}/>
        ):(

      <UserDetails user={currentUser} onBack={onBack}/>
        )}
    </section>
  )
}

export default UserDetailsPage
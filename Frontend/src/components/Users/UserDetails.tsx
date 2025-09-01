import { User } from "./ViewUser"

interface UserProps{
    user:User;
    onBack: ()=>void;
}

export default function UserDetails({ user, onBack }: UserProps) {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >← Back</button>
            <button
              onClick={onBack}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h3 className="text-2xl font-bold text-indigo-600 mb-4">
              {user.companyname}
            </h3>
            <div className="space-y-2">
              <p><strong>User ID:</strong> {user.userid}</p>
              <p><strong>User Type:</strong> {user.usertype}</p>
              <p><strong>Company Zone:</strong> {user.companyzone || "N/A"}</p>
              <p><strong>Company Branch:</strong> {user.companybranch || "N/A"}</p>
              <p><strong>Address 1:</strong> {user.add1}</p>
              <p><strong>Address 2:</strong> {user.add2}</p>
              <p><strong>State:</strong> {user.state}</p>
              <p><strong>City:</strong> {user.city}</p>
              <p><strong>Pincode:</strong> {user.pincode || "N/A"}</p>
              <p><strong>Gender:</strong> {user.gender}</p>
              <p><strong>Mobile:</strong> {user.mobile1}</p>
              <p><strong>Status:</strong> {user.status}</p>
              <p><strong>Web Access:</strong> {user.webaccess}</p>
              <p><strong>Agreement:</strong> {user.agreement}</p>
              <p><strong>DOB:</strong> {new Date(user.dob).toLocaleDateString()}</p>
              <p><strong>Auth ID:</strong> {user.auth_id}</p>
            </div>

    </section>
  )
}


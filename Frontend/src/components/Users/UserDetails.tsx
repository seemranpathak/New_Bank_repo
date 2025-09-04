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
            <div className="space-y-2 flex justify-between">
              <div className="flex flex-col w-[49%]">
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">User-Id</p>
                  <p className="w-[70%] text-center">{user.userid}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">User-Type</p>
                  <p className="w-[70%] text-center">{user.usertype}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Company Name</p>
                  <p className="w-[70%] text-center">{user.companyname}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Company Zone</p>
                  <p className="w-[70%] text-center">{user.companyzone}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Company Branch</p>
                  <p className="w-[70%] text-center">{user.companybranch}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Address 1</p>
                  <p className="w-[70%] text-center">{user.add1}</p>
                </div>
                  <div className="flex border border-solid border-gray-400 justify-center items-center">
                    <p className="font-semibold border-r p-3 w-[30%] text-center">Address 2</p>
                    <p className="w-[70%] text-center">{user.add2}</p>
                  </div>
                  <div className="flex border border-solid border-gray-400 justify-center items-center">
                    <p className="font-semibold border-r p-3 w-[30%] text-center">State</p>
                    <p className="w-[70%] text-center">{user.state}</p>
                  </div>
                  <div className="flex border border-solid border-gray-400 justify-center items-center">
                    <p className="font-semibold border-r p-3 w-[30%] text-center">City</p>
                    <p className="w-[70%] text-center">{user.city}</p>
                  </div>
              </div>
              <div className="flex flex-col w-[49%] ">
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Pincode</p>
                  <p className="w-[70%] text-center">{user.pincode}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Gender</p>
                  <p className="w-[70%] text-center">{user.gender}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Mobile</p>
                  <p className="w-[70%] text-center">{user.mobile1}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Status</p>
                  <p className="w-[70%] text-center">{user.status}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Web Access</p>
                  <p className="w-[70%] text-center">{user.webaccess}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">Agreement</p>
                  <p className="w-[70%] text-center">{user.agreement}</p>
                </div>
                <div className="flex border border-solid border-gray-400 justify-center items-center">
                  <p className="font-semibold border-r p-3 w-[30%] text-center">DOB</p>
                  <p className="w-[70%] text-center">{user.dob}</p>
                </div>
              </div>
              {/* <p><strong>Auth ID:</strong> {user.auth_id}</p> */}
            </div>

    </section>
  )
}


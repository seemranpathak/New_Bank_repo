import { useSelectedUser } from "../../context/SelectedUserContext";

export default function UserDetails() {
  const { selectedUser, setSelectedUser } = useSelectedUser(); // ✅ use clicked user
  if (!selectedUser) return null;

  return (
    <section>
      <button
        onClick={() => setSelectedUser(null)} // ✅ clear selected user
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
      >
        ✖
      </button>

      <h3 className="text-2xl font-bold text-indigo-600 mb-4">User Details</h3>

      <div className="border-b w-full mt-6 mb-8 border-solid border-gray-300" />

      <div className="space-y-2 flex justify-between">
        <div className="flex flex-col w-[49%]">
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">User-Id</p>
            <p className="w-[70%] text-center">{selectedUser.userid}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">User-Type</p>
            <p className="w-[70%] text-center">{selectedUser.usertype}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Name</p>
            <p className="w-[70%] text-center">{selectedUser.companyname}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Zone</p>
            <p className="w-[70%] text-center">{selectedUser.companyzone}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Company Branch</p>
            <p className="w-[70%] text-center">{selectedUser.companybranch}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Address 1</p>
            <p className="w-[70%] text-center">{selectedUser.add1}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Address 2</p>
            <p className="w-[70%] text-center">{selectedUser.add2}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">State</p>
            <p className="w-[70%] text-center">{selectedUser.state}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">City</p>
            <p className="w-[70%] text-center">{selectedUser.city}</p>
          </div>
        </div>

        <div className="flex flex-col w-[49%]">
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Pincode</p>
            <p className="w-[70%] text-center">{selectedUser.pincode}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Gender</p>
            <p className="w-[70%] text-center">{selectedUser.gender}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Mobile</p>
            <p className="w-[70%] text-center">{selectedUser.mobile1}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Status</p>
            <p className="w-[70%] text-center">{selectedUser.status}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Web Access</p>
            <p className="w-[70%] text-center">{selectedUser.webaccess}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Agreement</p>
            <p className="w-[70%] text-center">{selectedUser.agreement}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">DOB</p>
            <p className="w-[70%] text-center">{selectedUser.dob}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Name</p>
            <p className="w-[70%] text-center">{selectedUser.name}</p>
          </div>
          <div className="flex border border-solid border-gray-400 justify-center items-center">
            <p className="font-semibold border-r p-3 w-[30%] text-center">Email</p>
            <p className="w-[70%] text-center">{selectedUser.email}</p>
          </div>
        </div> 
      </div>
    </section>
  );
}

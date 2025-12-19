import { useState, useEffect } from "react";
import { supabase } from "../../../supabase";

type OwnerFields =
| "name"
| "address"
| "status"

type PropertyFields = 
| "address"
| "east"
| "west"
| "north"
| "south"

export interface OwnerState{
  name : string,
  address : string,
  status : string
}

export interface PropertyState{
  address : string,
  east : string,
  west : string,
  north : string,
  south : string,
}

interface PropertyOwnersProps{
  ownerData : OwnerState[],
  setOwnerData : (rows: OwnerState[]) => void;
  propertyData : PropertyState | null,
  setPropertyData : (row: PropertyState) => void,
}

interface Banks {
  userid: number;
  companyname: string;
  companybranch: string;
  usertype: string;
  auth_id: string;
  add1: string;
}

// type OwnerField = "name" | "address" | "status";

export default function PropertyOwners({ownerData, setOwnerData, propertyData, setPropertyData} : PropertyOwnersProps) {
  const [banks, setBanks] = useState<Banks[]>([]);
  const [showTable, setShowTable] = useState(false);
  const Empty_property : PropertyState = {
    address: "",
    east: "",
    west: "",
    north: "",
    south: "",
  }


  const addOwner = () =>{
    setOwnerData([
      ...ownerData,
      {
        name : "",
        address : "",
        status : ""
      },
    ]); setShowTable(true)}

const deleteOwner = (index: number) =>
    setOwnerData(ownerData.filter((_, i) => i !== index));

  // FIXED TYPE-SAFE VERSION
  const updateOwner = (
    index: number,
    field: OwnerFields,
    value: string
  ) => {
    const updated = [...ownerData];
    updated[index][field] = value;
    setOwnerData(updated);
  };

  const updateProperty = (
    field: PropertyFields,
    value: string
  ) => {
    setPropertyData({
      ...(propertyData ?? Empty_property),
      [field]: value,
    });
  };

  const fetchBanks = async () => {
    const { data, error } = await supabase
      .from("Users")
      .select("userid, companyname, companybranch, add1, usertype, auth_id")
      .eq("usertype", "Bank");

    if (data && !error) setBanks(data);
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  const handleSave = () => {
    const ownersObj: any = {};
    ownerData.forEach((o, i) => {
      ownersObj[i + 1] = {
        name: o.name,
        address: o.address,
        status: o.status
      };
    });

    const finalJSON = {
      owners: ownersObj,
      property: propertyData
    };

    console.log(finalJSON);
  };



  return (
    <div className="min-h-[100vh] w-[100%] text-[15px]">

      {banks.map((b) => (
        <div className="w-full min-h-[35%] border-x border-b" key={b.userid}>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              Bank Name
            </span>
            <span className="flex items-center px-5">
              {b.companyname}
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              Branch Name
            </span>
            <span className="flex items-center px-5">
              {b.companybranch}
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              Bank Address
            </span>
            <span className="flex items-center px-5">
              {b.add1}
            </span>
          </div>

          <div className="border-b h-[20%] w-full flex">
            <span className="w-[30%] border-r h-full flex items-center p-5">
              No. of Owners
            </span>
            <span className="flex items-center px-5">
              <button
                onClick={addOwner}
                className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700"
              >
                + Add New Owner
              </button>
            </span>
          </div>

          <div className="min-h-[20%] w-full flex">
            <span className="w-[30%] h-full flex items-center p-5">
              Name of All Joint Owners
            </span>

            <span className="flex items-start p-5 relative h-auto border-l">
              {showTable && (
                <div className="m-2 border">

                  <div className="flex border-b bg-gray-100 text-center font-medium w-full min-w-[500px]">
                    <div className=" py-2 w-[5%]">#</div>
                    <div className="border-x py-2 w-[45%]">Name</div>
                    <div className="border-r py-2 w-[45%]">Address</div>
                    <div className="border-r py-2 w-[20%]">Status</div>
                    <div className="py-2 px-4 w-[5%]">X</div>
                  </div>

                  {ownerData.map((rows,index) => (
                    <div  key={index} className="flex border-b text-center items-center">
                      
                      <div className=" py-2 w-[5%]">{index + 1}</div>
                      <div className="border-x p-2 w-[45%]">
                        <input
                          type="text"
                          className="border p-1 w-full"
                          value={rows.name}
                          onChange={(e) =>
                            updateOwner(index, "name", e.target.value)
                          }
                        />
                      </div>

                      <div className="border-r p-2 w-[45%]">
                        <input
                          type="text"
                          className="border p-1 w-full"
                          value={rows.address}
                          onChange={(e) =>
                            updateOwner(index, "address", e.target.value)
                          }
                        />
                      </div>

                      <div className="border-r p-2 w-[20%]">
                        <input
                          type="text"
                          className="border p-1 w-full"
                          value={rows.status}
                          onChange={(e) =>
                            updateOwner(index, "status", e.target.value)
                          }
                        />
                      </div>

                      <div className="p-2 w-[5%] flex justify-center">
                        <button
                          onClick={() => deleteOwner(index)}
                          className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                        >
                          x
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </span>
          </div>

        </div>
      ))}

      <div className="w-full h-[45%] flex mt-10 justify-between ">

        <div className="border w-[49%] min-h-full">

          <div className="flex w-full h-[100%] text-[15px] border-b">
            <div className="w-[35%] border-r p-2">
              <label>Property Address as Per Registration Record</label>
            </div>
            <div className="w-[65%] h-[98%] p-2">
              <textarea
                className="w-full h-full border p-2"
                onChange={(e) => updateProperty("address", e.target.value)}
              ></textarea>
            </div>
          </div>

        </div>

        <div className="border w-[49%] h-full">

          <div className="w-full h-[15%] border-b text-[15px] flex items-center px-2">
            Boundaries of Property
          </div>

          <div className="flex w-full h-[42.5%] text-[15px] border-b">
            <div className="w-[50%] h-full border-r p-2">
              East
              <textarea
                className="w-full p-2 h-[80%] border"
                onChange={(e) => updateProperty("east", e.target.value)}
              ></textarea>
            </div>
            <div className="w-[50%] h-full p-2">
              West
              <textarea
                className="w-full p-2 h-[80%] border"
                onChange={(e) => updateProperty("west", e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="flex w-full h-[42.5%] text-[15px]">
            <div className="w-[50%] h-full border-r p-2">
              North
              <textarea
                className="w-full h-[80%] p-2 border"
                onChange={(e) => updateProperty("north", e.target.value)}
              ></textarea>
            </div>
            <div className="w-[50%] h-full p-2">
              South
              <textarea
                className="w-full h-[80%] p-2 border"
                onChange={(e) => updateProperty("south", e.target.value)}
              ></textarea>
            </div>
          </div>

        </div>
      </div>

      <div className="flex mt-10 justify-center">
        <button
          onClick={handleSave}
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
        >
          Save
        </button>
      </div>

    </div>
  );
}

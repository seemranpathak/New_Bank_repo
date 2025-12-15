type GuarantorFields = 
| "name"
| "network"

interface GuarantorProps {
  data : GuarantorState[];
  setData : (rows : GuarantorState[]) => void;
}

export interface GuarantorState{
  name : string;
  network : string;
}

export default function Guarantor({ data, setData } : GuarantorProps) {
  const addRow = () => {
    setData([...data, { name: "", network: ""}]);
  };

  const updateRow = (index: number, field: GuarantorFields, value: string) => {
  const updated = [...data];
  updated[index] = {
    ...updated[index],
    [field] : value
  };
  setData(updated);
  };

  const deleteRow = (index: number) => {
    setData(data.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className="max-w-[100%] border-x border-b">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addRow}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Row
          </button>
        </div>

        {/* PSEUDO TABLE */}
        <div className="m-2  border">
          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[45%]">Name of Guarantor</div>
            <div className="border-r py-2 w-[45%]">Network</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {data.map((rows, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              <div className="border-r p-2 w-[45%]">
                <input 
                value={rows.name}
                onChange={e => updateRow(index,"name", e.target.value)}
                type="text" className="border p-1 w-full" />
              </div>
              <div className="border-r p-2 w-[45%]">
                <input 
                value={rows.network}
                onChange={e => updateRow(index,"network", e.target.value)}
                type="text" className="border p-1 w-full" />
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteRow(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center w-full h-[50px]">
          <button className="text-white bg-green-500 rounded hover:bg-green-600 px-3 py-1">Save</button>
        </div>
      </div>
    </div>
  )
}


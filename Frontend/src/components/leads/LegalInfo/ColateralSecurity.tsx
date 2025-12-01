import { useState } from "react";
export default function ColateralSecurity() {
  const [rowsImmovable, setRowsImmovable] = useState<any[]>([]);
  const [rowsMovable, setRowsMovable] = useState<any[]>([]);

  const addImmovable = () => setRowsImmovable([...rowsImmovable, {}]);
  const deleteImmovable = (index: number) =>
    setRowsImmovable(rowsImmovable.filter((_, i) => i !== index));

  const addMovable = () => setRowsMovable([...rowsMovable, {}]);
  const deleteMovable = (index: number) =>
    setRowsMovable(rowsMovable.filter((_, i) => i !== index));
  return (
    <div className="flex flex-col justify-between  w-full h-full min-h-[70vh]">

      {/* IMMOVABLE ASSETS */}
      <div className="max-w-[100%] border-x border-b h-[45%]">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addImmovable}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Immovable Assets
          </button>
        </div>

        <p className="m-2 h-[10%]">Immovable Assets: </p>
        <div className="m-2 border">

          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[30%]">Complete Address</div>
            <div className="border-r py-2 w-[30%]">CERSAI search Details</div>
            <div className="border-r py-2 w-[30%]">Notice of Intimation Details</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {rowsImmovable.map((_, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              <div className="border-r p-2 w-[30%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="border-r p-2 w-[30%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="N/A">N/A</option>
                </select>
              </div>

              <div className="border-r p-2 w-[30%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="N/A">N/A</option>
                </select>
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteImmovable(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center h-[50px]">
          <button className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white">
            Save
          </button>
        </div>
      </div>

      <div className="h-[10%] w-ful">
          <div className="border-b border-gray-300 w-[50%] mx-auto" />
      </div>

      {/* MOVABLE ASSETS */}
      <div className="max-w-[100%] border-x border-y  h-[45%]">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addMovable}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Movable Assets
          </button>
        </div>

        <p className="m-2 h-[7%]">Movable Assets: </p>
        <div className="m-2 border">

          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[45%]">Nature of Movable Asset</div>
            <div className="border-r py-2 w-[45%]">Charge Created in Transport Department</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {rowsMovable.map((_, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              <div className="border-r p-2 w-[45%]">
                <select className="border py-1 w-full">
                  <option value="">---</option>
                  <option value="Commercial Vehicle">Commercial Vehicle</option>
                  <option value="Personal Vehicle">Personal Vehicle</option>
                  <option value="Other Movable Asset">Other Movable Asset</option>
                </select>
              </div>

              <div className="border-r p-2 w-[45%]">
                <input type="text" className="border p-1 w-full" />
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteMovable(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center h-[50px]">
          <button className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white">
            Save
          </button>
        </div>
      </div>
    </div>
  )
}


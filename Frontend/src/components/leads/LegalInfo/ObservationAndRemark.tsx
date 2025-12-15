type ObservationAndRemarkFields = 
| "observation_and_remarks"

interface ObservationAndRemarksProps {
  data : ObservationAndRemarksState[];
  setData : (rows : ObservationAndRemarksState[]) => void;
}

export interface ObservationAndRemarksState{
  observation_and_remarks : string;
}
export default function ObservationAndRemark({ data, setData } : ObservationAndRemarksProps) {

  const addRow = () => {
    setData([...data, { observation_and_remarks: ""}]);
  };

  const updateRow = (index: number, field: ObservationAndRemarkFields, value: string) => {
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
            <div className=" py-2 w-[5%]">#</div>
            <div className="border-x py-2 w-[90%]">Observation and Remark</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {data.map((rows, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border- py-2 w-[5%]">{index + 1}.</div>

              <div className="border-x p-2 w-[90%]">
                <textarea
                 value={rows.observation_and_remarks}
                 onChange = {e => updateRow(index, "observation_and_remarks", e.target.value)}
                 className="border w-full h-full p-2" name="document-desc" id="document-desc"></textarea>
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


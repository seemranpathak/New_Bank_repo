type LegalDocumentsRefferedFields = 
| "name"
| "date"
| "stamp_duty_paid_date"
| "stamp_duty_amount"
| "remark"

interface LegalDocumentsRefferedProps {
  data : LegalDocumentsRefferedState[];
  setData : (rows : LegalDocumentsRefferedState[]) => void;
}

export interface LegalDocumentsRefferedState{
  name : string;
  date : string;
  stamp_duty_paid_date : string;
  stamp_duty_amount : string;
  remark : string;
}
export default function LegalDocumentsReffered({ data, setData } : LegalDocumentsRefferedProps) {

  const addRow = () => {
    setData([...data, { name: "", date: "", stamp_duty_paid_date: "", stamp_duty_amount:"", remark: ""}]);
  };

  const updateRow = (index: number, field: LegalDocumentsRefferedFields, value: string) => {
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
            <div className="border-x py-2 w-[25%]">	Name of Document</div>
            <div className="border-x py-2 w-[15%]">	Date of Document</div>
            <div className="border-x py-2 w-[15%]">	Date of Stamp Duty Paid</div>
            <div className="border-x py-2 w-[20%]">	Amount of Stamp Duty Paid (in Rs.)</div>
            <div className="border-x py-2 w-[25%]">	Remark</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {data.map((rows, index) => (
            <div key={index} className="flex border-b text-center ">
              <div className=" py-2 w-[5%] ">{index + 1}.</div>

              <div className=" p-2 w-[25%]  border-l  h-[105px]">
                <input
                value={rows.name}
                onChange={e => updateRow(index,"name",e.target.value)}
                className="border p-1 w-full " type="text" />
              </div>
              <div className=" p-2 w-[15%] border-l h-[105px]">
                <input
                value={rows.date}
                onChange={e => updateRow(index,"date",e.target.value)}
                className="border p-1 w-full" type="text" />
              </div>
              <div className=" p-2 w-[15%] border-l  h-[105px]">
                <input
                value={rows.stamp_duty_paid_date}
                onChange={e => updateRow(index,"stamp_duty_paid_date",e.target.value)}
                className="border p-1 w-full" type="text" />
              </div>
              <div className=" p-2 w-[20%]  h-[105px] border-l">
                <input
                value={rows.stamp_duty_amount}
                onChange={e => updateRow(index,"stamp_duty_amount",e.target.value)} 
                className="border p-1 w-full" type="text" />
              </div>
              <div className="border-x p-2 w-[25%]">
                <textarea
                value={rows.remark}
                onChange={e => updateRow(index,"remark",e.target.value)} 
                className="border w-full h-[80px] p-2" name="document-desc" id="document-desc"></textarea>
              </div>

              <div className="p-2 w-[5%] flex justify-center items-center">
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


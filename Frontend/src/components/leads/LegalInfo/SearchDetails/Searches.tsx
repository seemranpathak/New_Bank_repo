

export interface SearchRow {
  id: string,
  search_type: string;
  plot_no: number | string;
  village_name: string;
  taluka: string;
  district: string;
  fees: number | string;
}

type SearchField =
  | "search_type"
  | "plot_no"
  | "village_name"
  | "taluka"
  | "district"
  | "fees";

interface SearchesProps {
  data: SearchRow[];
  setData: (rows: SearchRow[]) => void;
}

export default function Searches({ data, setData }: SearchesProps) {

  const addRow = () => {
    setData([
      ...data,
      {
        id: crypto.randomUUID(),
        search_type: "",
        plot_no: "",
        village_name: "",
        taluka: "",
        district: "",
        fees: ""
      }
    ]);
  };

  const deleteRow = (id: string) => {
    setData(data.filter(row => row.id !== id));
  };  

  const updateRow = (index: number, field: SearchField, value: string) => {
  const updated = [...data];
  updated[index] = {
    ...updated[index],
    [field] : value
  };
  setData(updated);
  };
  // useEffect(()=>{
  //   updateRow
  // },[data])

  return (
    <div className="border-x border-b min-h-full w-[100%] ">
      <div className="border-b h-[15%] flex items-center">
        <button
          onClick={addRow}
          className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
        >
          + Add Row
        </button>
      </div>

      <p className="m-2 h-[10%]">Searches:</p>

      <div className="border m-2 w-full">
        <table className="w-[100%] ">
          <thead className="border-b">
            <tr>
              <th className="py-2 border-r px-2">#</th>
              <th className="py-2 border-r">Search Type</th>
              <th className="py-2 border-r">Plot No.</th>
              <th className="py-2 border-r">Name of Village</th>
              <th className="py-2 border-r">Taluka</th>
              <th className="py-2 border-r">District</th>
              <th className="py-2 border-r w-[10%]">Fees</th>
              <th className="px-2">X</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row, index) => (
              <tr key={row.id} className="border-b">
                <td className="text-center w-[5%] py-2 border-r">{index + 1}.</td>

                <td className="text-center w-[10%] py-2 border-r p-2">
                  <select
                    className="border py-1"
                    value={row.search_type}
                    onChange={e => updateRow(index, "search_type", e.target.value)}
                  >
                    <option value="">Select Search Type</option>
                    <option value="Plot No.">Plot No.</option>
                    <option value="Old CTS No.">Old CTS No.</option>
                    <option value="New CTS No.">New CTS No.</option>
                    <option value="CS No.">CS No.</option>
                    <option value="Khata No.">Khata No.</option>
                    <option value="PUI No.">PUI No.</option>
                    <option value="Survey No.">Survey No.</option>
                    <option value="GAT No.">GAT No.</option>
                    <option value="Final Plot No.">Final Plot No.</option>
                    <option value="Other">Other</option>
                  </select>
                </td>

                <td className="text-center w-[10%] border-r p-2">
                  <input
                    type="text"
                    className="border w-[120px] p-1"
                    value={row.plot_no}
                    onChange={e => updateRow(index, "plot_no", e.target.value)}
                  />
                </td>

                <td className="text-center w-[10%] border-r p-2">
                  <input
                    type="text"
                    className="border w-[150px] p-1"
                    value={row.village_name}
                    onChange={e => updateRow(index, "village_name", e.target.value)}
                  />
                </td>

                <td className="text-center w-[10%] border-r p-2">
                  <input
                    type="text"
                    className="border w-[150px] p-1"
                    value={row.taluka}
                    onChange={e => updateRow(index, "taluka", e.target.value)}
                  />
                </td>

                <td className="text-center w-[10%] border-r p-2">
                  <input
                    type="text"
                    className="border w-[150px] p-1"
                    value={row.district}
                    onChange={e => updateRow(index, "district", e.target.value)}
                  />
                </td>

                <td className="text-center w-[10%] border-r p-2">
                  <input
                    type="text"
                    className="border w-[120px] p-1"
                    value={row.fees}
                    onChange={e => updateRow(index, "fees", e.target.value)}
                  />
                </td>

                <td className="text-center w-[5%]">
                  <button
                    onClick={() => deleteRow(row.id)}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-[100%] px-2"
                  >
                    x
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

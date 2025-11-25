
export default function SearchDetails() {
  let i = 1;
  return (
    <div className=" w-full h-[100vh] text-[15px]">
      <div className="border-x border-b h-[50%] w-full">
        <div className="border-b h-[15%] flex items-center">
          <button className="bg-indigo-600 text-white px-3 py-1 rounded m-2">+ Add Row</button>
        </div>
        <div className="">
          <p className="m-2 h-[10%]">Searches: </p>
          <div className="border h-[85%] m-2">
            <table className="w-full">
              <thead className="border-b">
                <tr className="">
                  <th className="py-2 border-r px-2">#</th>
                  <th className="py-2 border-r">Search Type</th>
                  <th className="py-2 border-r">Plot No.</th>
                  <th className="py-2 border-r">Name of Village</th>
                  <th className="py-2 border-r">Taluka</th>
                  <th className="py-2 border-r">District</th>
                  <th className="py-2 border-r">Fees</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="w-full">
                <tr>
                  <td className="text-center  w-[10%] py-2 border-r ">{i++}.</td>
                  <td className="text-center  w-[10%] py-2 border-r p-2">
                    <select name="search-type" id="search-type" className="border py-1 ">
                      <option value="">Select Search Type</option>
                      <option value="Plot No.">Plot No.</option>
                      <option value="Plot No.">Old CTS No.</option>
                      <option value="Plot No.">New CTS No.</option>
                      <option value="Plot No.">CS No.</option>
                      <option value="Plot No.">Khata No.</option>
                      <option value="Plot No.">PUI No.</option>
                      <option value="Plot No.">Survey No.</option>
                      <option value="Plot No.">GAT No.</option>
                      <option value="Plot No.">Final Plot No.</option>
                      <option value="Plot No.">Other</option>
                    </select>
                  </td>
                  <td className="text-center  w-[10%] border-r">
                    <input type="text" className="border m-2 p-1"/>
                  </td>
                  <td className="text-center  w-[10%] border-r">
                    <input type="text" className="border m-2 p-1"/>
                  </td>
                  <td className="text-center  w-[10%] border-r">
                    <input type="text" className="border m-2 p-1"/>
                  </td>
                  <td className="text-center  w-[10%] border-r">
                    <input type="text" className="border m-2 p-1"/>
                  </td>
                  <td className="text-center  w-[10%] border-r">
                    <input type="text" className="border m-2 p-1"/>
                  </td>
                  <td className="text-center w-[10%]">
                    <button className="bg-red-500 hover:bg-red-600 text-white rounded-[100%] px-3 py-1">x</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}


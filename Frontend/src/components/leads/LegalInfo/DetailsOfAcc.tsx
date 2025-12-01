export default function DetailsOfAcc() {
  return (
    <div className="h-full w-full min-h-[50vh]">
      <div className="flex justify-between">
        <div className="border-x border-b w-[32%] h-full text-[15px]">

          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Details of A/C.</h6>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label className="w-full" htmlFor="acc-name">Name of A/c</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="acc-name" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="acc-no">A/c No</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="acc-no" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="acc-type">Type of A/c</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <select className="border w-full py-1" name="acc-type" id="acc-type">
                <option value="">---</option>
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
              </select>
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="bank-name">Name of Bank</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="bank-name" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="branch-address">Address of Branch</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="branch-address" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="ifsc-code">IFSC Code</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="ifsc-code" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="cheque-date">Date Cheque Presented</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="cheque-date" type="text" className="border w-full p-1" />
            </div>
          </div>

        </div>

  {/* ----------------------------------------------------------------- */}
        <div className="border-x border-b w-[32%] h-full text-[15px]">

          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Cheque Details</h6>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label className="bank-name-2" htmlFor="acc-name">Name of Bank</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="bank-name-2" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="branch-add">Address of Branch</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="bracnh-add" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="ifsc-code-2">IFSC Code</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="ifsc-code-2" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-date">Cheque Dated</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="chq-date" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-no">Cheque No.</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="chq-no" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-amt">Amount of Cheque</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="chq-amt" type="text" className="border w-full p-1" />
            </div>
          </div>

        </div>

  {/* ----------------------------------------------------------------- */}
        <div className="border-x border-b w-[32%] h-full text-[15px]">

          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Details of Returned Memo</h6>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label className="return-date" htmlFor="acc-name">Date of Return</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="return-date" type="text" className="border w-full p-1" />
            </div>
          </div>

          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="endorsment-details">Endorsement Details</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input id="endorsment-details" type="text" className="border w-full p-1" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center w-full mt-10">
        <button className="bg-green-500 px-5 py-2 text-white rounded hover:bg-green-600">Save</button>
      </div>
    </div>
  )
}

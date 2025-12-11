interface AccDetailsProps{
  "acc_name" : string;
  "acc_no" : string;
  "acc_type" : string;
  "bank_name" : string;
  "branch_add" : string;
  "IFSC_code" : string;
  "date_cheque_presented" : string;
}

interface ChequeDetailsProps{
  "bank_name" : string;
  "branch_add" : string;
  "IFSC_code" : string;
  "cheque_dated" : string;
  "cheque_no" : string;
  "cheque_amount" : string;
}

interface ReturnedMemoDetialsProps{
  "return_date" : string;
  "endorsement_details" : string;
}
export interface DetailsOfAccState{
  "acc_details" : AccDetailsProps;
  "cheque_details" : ChequeDetailsProps;
  "returned_memo_details" : ReturnedMemoDetialsProps;
}
interface DetailsOfAccProps{
  data : DetailsOfAccState;
  setData : (val:DetailsOfAccState) => void;
}
export default function DetailsOfAcc({ data, setData }: DetailsOfAccProps) {
  const update = (
    section: keyof DetailsOfAccState,
    key: keyof AccDetailsProps | keyof ChequeDetailsProps | keyof ReturnedMemoDetialsProps,
    value: string
  ) => {
    setData({
      ...data,
      [section]: {
        ...data[section],
        [key]: value,
      },
    });
  };

  return (
    <div className="h-full w-full min-h-[50vh]">
      <div className="flex justify-between">

        {/* ------------------- ACCOUNT DETAILS ------------------- */}
        <div className="border-x border-b w-[32%] h-full text-[15px]">
          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Details of A/C.</h6>

          {/* Name of A/c */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="acc-name">Name of A/c</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="acc-name"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.acc_name}
                onChange={(e) => update("acc_details", "acc_name", e.target.value)}
              />
            </div>
          </div>

          {/* A/c No */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="acc-no">A/c No</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="acc-no"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.acc_no}
                onChange={(e) => update("acc_details", "acc_no", e.target.value)}
              />
            </div>
          </div>

          {/* Type of A/c */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="acc-type">Type of A/c</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <select
                id="acc-type"
                className="border w-full py-1"
                value={data.acc_details.acc_type}
                onChange={(e) => update("acc_details", "acc_type", e.target.value)}
              >
                <option value="">---</option>
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
              </select>
            </div>
          </div>

          {/* Name of Bank */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="bank-name">Name of Bank</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="bank-name"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.bank_name}
                onChange={(e) => update("acc_details", "bank_name", e.target.value)}
              />
            </div>
          </div>

          {/* Branch Address */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="branch-address">Address of Branch</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="branch-address"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.branch_add}
                onChange={(e) => update("acc_details", "branch_add", e.target.value)}
              />
            </div>
          </div>

          {/* IFSC */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="ifsc-code">IFSC Code</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="ifsc-code"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.IFSC_code}
                onChange={(e) => update("acc_details", "IFSC_code", e.target.value)}
              />
            </div>
          </div>

          {/* Date Cheque Presented */}
          <div className="h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="cheque-date">Date Cheque Presented</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="cheque-date"
                type="text"
                className="border w-full p-1"
                value={data.acc_details.date_cheque_presented}
                onChange={(e) =>
                  update("acc_details", "date_cheque_presented", e.target.value)
                }
              />
            </div>
          </div>
        </div>

        {/* ------------------- CHEQUE DETAILS ------------------- */}
        <div className="border-x border-b w-[32%] h-full text-[15px]">
          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Cheque Details</h6>

          {/* Bank Name */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="bank-name-2">Name of Bank</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="bank-name-2"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.bank_name}
                onChange={(e) => update("cheque_details", "bank_name", e.target.value)}
              />
            </div>
          </div>

          {/* Branch */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="branch-add">Address of Branch</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="branch-add"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.branch_add}
                onChange={(e) => update("cheque_details", "branch_add", e.target.value)}
              />
            </div>
          </div>

          {/* IFSC */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="ifsc-code-2">IFSC Code</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="ifsc-code-2"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.IFSC_code}
                onChange={(e) => update("cheque_details", "IFSC_code", e.target.value)}
              />
            </div>
          </div>

          {/* Cheque Dated */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-date">Cheque Dated</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="chq-date"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.cheque_dated}
                onChange={(e) =>
                  update("cheque_details", "cheque_dated", e.target.value)
                }
              />
            </div>
          </div>

          {/* Cheque No */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-no">Cheque No.</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="chq-no"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.cheque_no}
                onChange={(e) => update("cheque_details", "cheque_no", e.target.value)}
              />
            </div>
          </div>

          {/* Cheque Amount */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="chq-amt">Amount of Cheque</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="chq-amt"
                type="text"
                className="border w-full p-1"
                value={data.cheque_details.cheque_amount}
                onChange={(e) =>
                  update("cheque_details", "cheque_amount", e.target.value)
                }
              />
            </div>
          </div>
        </div>

        {/* ------------------- RETURNED MEMO ------------------- */}
        <div className="border-x border-b w-[32%] h-full text-[15px]">
          <h6 className="border-b px-3 py-3 h-[12.5%] font-semibold">Details of Returned Memo</h6>

          {/* Return Date */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="return-date">Date of Return</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="return-date"
                type="text"
                className="border w-full p-1"
                value={data.returned_memo_details.return_date}
                onChange={(e) =>
                  update("returned_memo_details", "return_date", e.target.value)
                }
              />
            </div>
          </div>

          {/* Endorsement */}
          <div className="border-b h-[12.5%] flex">
            <div className="border-r w-[50%] flex items-center px-2 py-3">
              <label htmlFor="endorsment-details">Endorsement Details</label>
            </div>
            <div className="w-[50%] flex items-center px-2">
              <input
                id="endorsment-details"
                type="text"
                className="border w-full p-1"
                value={data.returned_memo_details.endorsement_details}
                onChange={(e) =>
                  update("returned_memo_details", "endorsement_details", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center w-full mt-10">
        <button className="bg-green-500 px-5 py-2 text-white rounded hover:bg-green-600">
          Save
        </button>
      </div>
    </div>
  );
}


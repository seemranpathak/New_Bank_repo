import { useState } from "react";
export interface SearchInfoState {
  search_for: string;

  search_period_from: string;
  search_period_to: string;

  search_SRO_from: string;
  search_SRO_to: string;
  search_SRO_others: string;

  fee_paid: string;
  fee_amount: number;

  searched_by_name: string;
  searched_by_date: string;
  receipt_no: string;
}

interface SearchInfoProps {
  data: SearchInfoState;
  setData: (val: SearchInfoState) => void;
}

export default function SearchInfo({ data, setData }: SearchInfoProps) {
  const update = (field: keyof SearchInfoState, value: string) => {
    const numberFields: (keyof SearchInfoState)[] = ["fee_amount"];
    setData({
      ...data,
      [field]: numberFields.includes(field)
        ? value === "" ? "" : Number(value)
        : value,
    });
  };

  return (
    <div className="h-[50%] w-full border">
      {/* Search for */}
      
      <div className="w-full flex border-b items-center">
        <div className="w-1/2 p-4"><label>Search for:</label></div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-2 border"
            value={data?.search_for}
            onChange={(e) => update("search_for", e.target.value)}
          >
            <option value="">---</option>
            <option value="Land">Land</option>
            <option value="Land & Structure">Land & Structure</option>
            <option value="Shop">Shop</option>
            <option value="Commercial Office">Commercial Office</option>
            <option value="Industrial Gala">Industrial Gala</option>
            <option value="Flat">Flat</option>
            <option value="Residential Flat">Residential Flat</option>
            <option value="Mhada/Cidco Alloted Flat">Mhada/Cidco Alloted Flat</option>
            <option value="Duplex">Duplex</option>
            <option value="Pent House">Pent House</option>
            <option value="Bungalow">Bungalow</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Search period */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4"><label>Search period:</label></div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <label>From:</label>
              <input
                className="w-full border p-2"
                value={data?.search_period_from}
                onChange={(e) => update("search_period_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-2"
                value={data?.search_period_to}
                onChange={(e) => update("search_period_to", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SRO */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4"><label>SRO:</label></div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <label>From:</label>
              <input
                className="w-full border p-1"
                value={data?.search_SRO_from}
                onChange={(e) => update("search_SRO_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-1"
                value={data?.search_SRO_to}
                onChange={(e) => update("search_SRO_to", e.target.value)}
              />
            </div>

            <div>
              <label>If other specify:</label>
              <input
                className="w-full border p-1"
                value={data?.search_SRO_others}
                onChange={(e) => update("search_SRO_others", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Fee */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4"><label>Search Fee Paid:</label></div>
        <div className="w-1/2 p-2 border-l space-y-3">
          <select
            className="w-full p-1 border"
            value={data?.fee_paid}
            onChange={(e) => update("fee_paid", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>

          <div>
            <input
              className="w-full border p-1"
              type="text"
              placeholder="Enter amount"
              value={data?.fee_amount}
              onChange={(e) => update("fee_amount", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Searched By */}
      <div className="w-full flex">
        <div className="w-1/2 p-4"><label>Searched By:</label></div>

        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <label>Name:</label>
              <input
                className="w-full border p-1"
                value={data?.searched_by_name}
                onChange={(e) => update("searched_by_name", e.target.value)}
              />
            </div>

            <div>
              <label>Date:</label>
              <input
                className="w-full border p-1"
                value={data?.searched_by_date}
                onChange={(e) => update("searched_by_date", e.target.value)}
              />
            </div>

            <div>
              <label>Receipt#:</label>
              <input
                className="w-full border p-1"
                value={data?.receipt_no}
                onChange={(e) =>
                  update("receipt_no", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

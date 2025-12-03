// SearchInfo.tsx
import React from "react";

export interface SearchInfoState {
  search_carried_for: string;
  search_period_years: number | "";
  period_from: string;
  period_to: string;

  sro: string;
  sro_from: string;
  sro_to: string;
  sro_other: string;

  fee_paid: string;
  fee_details: string;

  clerk_name: string;
  search_date: string;
  receipt_no: string;
}

interface SearchInfoProps {
  data: SearchInfoState;
  setData: (val: SearchInfoState) => void;
}

export default function SearchInfo({ data, setData }: SearchInfoProps) {
  const update = (field: keyof SearchInfoState, value: string) => {
    setData({
      ...data,
      [field]:
        field === "search_period_years" ? (value === "" ? "" : Number(value)) : value,
    });
  };

  return (
    <div className="h-[50%] w-full border">
      {/* Search carried out for */}
      <div className="w-full flex border-b items-center">
        <div className="w-1/2 p-4">
          <label>Search to be carried out for:</label>
        </div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-2 border"
            value={data.search_carried_for}
            onChange={(e) => update("search_carried_for", e.target.value)}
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
        <div className="w-1/2 p-4">
          <label>Search period (years):</label>
        </div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <select
            className="w-full p-2 border"
            value={data.search_period_years}
            onChange={(e) => update("search_period_years", e.target.value)}
          >
            <option value="">0</option>
            {[...Array(31)].map((_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>

          <div className="space-y-2">
            <div>
              <label>From:</label>
              <input
                className="w-full border p-2"
                type="text"
                value={data.period_from}
                onChange={(e) => update("period_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-2"
                type="text"
                value={data.period_to}
                onChange={(e) => update("period_to", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SRO Search */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">
          <label>SRO:</label>
        </div>
        <div className="w-1/2 p-2 space-y-3 border-l">
          <select
            className="w-full p-1 border"
            value={data.sro}
            onChange={(e) => update("sro", e.target.value)}
          >
            <option value="">---</option>
            <option>Mumbai</option>
            <option>Andheri</option>
            <option>Borivali</option>
            <option>Kurla</option>
            <option>Vasai</option>
            <option>Palghar</option>
            <option>Thane</option>
            <option>Kalyan</option>
            <option>Ulhasnagar</option>
            <option>Bhiwandi</option>
            <option>Vada</option>
            <option>Panvel</option>
            <option>Other</option>
          </select>

          <div className="space-y-2">
            <div>
              <label>From:</label>
              <input
                className="w-full border p-1"
                value={data.sro_from}
                onChange={(e) => update("sro_from", e.target.value)}
              />
            </div>

            <div>
              <label>To:</label>
              <input
                className="w-full border p-1"
                value={data.sro_to}
                onChange={(e) => update("sro_to", e.target.value)}
              />
            </div>

            <div>
              <label>If other specify:</label>
              <input
                className="w-full border p-1"
                value={data.sro_other}
                onChange={(e) => update("sro_other", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Fee Paid */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">
          <label>Search Fee Paid:</label>
        </div>

        <div className="w-1/2 p-2 border-l space-y-3">
          <select
            className="w-full p-1 border"
            value={data.fee_paid}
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
              placeholder="If yes, enter details"
              value={data.fee_details}
              onChange={(e) => update("fee_details", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Search carried out by */}
      <div className="w-full flex">
        <div className="w-1/2 p-4">
          <label>Search Carried Out By:</label>
        </div>

        <div className="w-1/2 p-2 space-y-3 border-l">
          <div className="space-y-2">
            <div>
              <label>Clerk Name:</label>
              <input
                className="w-full border p-1"
                value={data.clerk_name}
                onChange={(e) => update("clerk_name", e.target.value)}
              />
            </div>

            <div>
              <label>On Date:</label>
              <input
                className="w-full border p-1"
                value={data.search_date}
                onChange={(e) => update("search_date", e.target.value)}
              />
            </div>

            <div>
              <label>Receipt#:</label>
              <input
                className="w-full border p-1"
                value={data.receipt_no}
                onChange={(e) => update("receipt_no", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function LeadContacts() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [showStartCal, setShowStartCal] = useState(false);
  const [showEndCal, setShowEndCal] = useState(false);

  return (
    <div>
      <h6 className="text-2xl font-semibold text-indigo-600">Select Date Range:</h6>

      <div className="w-[50%]">
        <div className="flex justify-between w-full items-center mb-6">

          {/* ---------------- START DATE ---------------- */}
          <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label htmlFor="startDate">Start Date:</label>

            <input
              className="border p-2 rounded"
              id="startDate"
              type="text"
              value={startDate ? startDate.toISOString().split("T")[0] : ""}
              onClick={() => {
                setShowStartCal(true);
                setShowEndCal(false);
              }}
              readOnly
            />

            {showStartCal && (
              <div
                className="absolute top-[75px] z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                    setShowStartCal(false);
                    setEndDate(null); // reset end date because old one might become invalid
                  }}
                  inline
                />
              </div>
            )}
          </span>

          {/* ---------------- END DATE ---------------- */}
          <span className="text-start w-[50%] p-1 flex flex-col relative">
            <label htmlFor="endDate">End Date:</label>

            <input
              className="border p-2 rounded"
              id="endDate"
              type="text"
              value={endDate ? endDate.toISOString().split("T")[0] : ""}
              onClick={() => {
                if (!startDate) return; // don't open unless start date is chosen
                setShowEndCal(true);
                setShowStartCal(false);
              }}
              readOnly
            />

            {showEndCal && (
              <div
                className="absolute top-[75px] z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <DatePicker
                  selected={endDate}
                  onChange={(date) => {
                    setEndDate(date);
                    setShowEndCal(false);
                  }}
                  minDate={startDate || undefined}  // disables all dates before start date
                  inline
                />
              </div>
            )}
          </span>
        </div>

        {/* ---------------- RADIO OPTIONS ---------------- */}
        <label className="text-2xl font-semibold text-indigo-600" htmlFor="fields">
          Fields:
        </label>

        <div className="mt-2 text-lg text-gray-600 space-x-2">
          <input id="all-fields" type="radio" name="fields" />
          <label htmlFor="all-fields">All Fields</label>
        </div>

        <div className="mt-2 text-lg text-gray-600 space-x-2">
          <input id="some-fields" type="radio" name="fields" />
          <label htmlFor="some-fields">Only Applicant & Co-Applicant</label>
        </div>
      </div>
    </div>
  );
}

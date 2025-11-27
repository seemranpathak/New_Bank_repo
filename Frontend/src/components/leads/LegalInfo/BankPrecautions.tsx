import { useState } from "react";

export default function BankPrecautions() {
  const precautionsList = [
    "Notice of Intimation",
    "CERSAI",
    "Lein Marking / Visit",
    "Construction as per Approved Plan",
    "Full Receipts",
    "Possession Letter",
    "Loan Against Land & Building",
    "Loan By Private Limited Company",
    "Society is not yet formed",
    "OC not available",
    "Under Construction Flat/Shop",
    "Others, If Any",
  ];

  const [selectedPrecautions, setSelectedPrecautions] = useState<string[]>([]);

  const handleCheckboxChange = (precaution: string) => {
    setSelectedPrecautions(prev =>
      prev.includes(precaution)
        ? prev.filter(item => item !== precaution)
        : [...prev, precaution]
    );
  };

  return (
    <div className="space-y-2 border-x border-b p-3">
      <label htmlFor="precautions">
        <b>Please select precautions that should be taken by bank branch:</b>
      </label>
      <div className="flex flex-col space-y-1">
        {precautionsList.map((precaution, idx) => (
          <div key={idx} className="flex items-center space-x-2">
            <input
              type="checkbox"
              id={`precaution-${idx}`}
              checked={selectedPrecautions.includes(precaution)}
              onChange={() => handleCheckboxChange(precaution)}
            />
            <label htmlFor={`precaution-${idx}`}>{precaution}</label>
          </div>
        ))}
      </div>
      {/* <div className="mt-2">
        <strong>Selected Precautions:</strong>{" "}
        {selectedPrecautions.length ? selectedPrecautions.join(", ") : "None"}
      </div> */}
    </div>
  );
}

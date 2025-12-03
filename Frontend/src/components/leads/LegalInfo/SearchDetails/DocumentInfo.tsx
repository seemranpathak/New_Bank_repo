// DocumentInfo.tsx
import React, { useEffect } from "react";

export interface ShareCertificateRow {
  certificateNo: string;
  issueDate: string;
  from: string;
  to: string;
}

export interface OCRow {
  receiptDate: string;
}

export interface DocumentInfoState {
  shareCertificates: ShareCertificateRow[];
  ocRecords: OCRow[];
  sharedCertificateIssued: string;
  ocReceived: string;
  confirmingParty: string;
  chainDocumentsMissing: string;
  deathOfOwner: string;
  specificDocuments: string;
}

interface DocumentInfoProps {
  data: DocumentInfoState;
  setData: (val: DocumentInfoState) => void;
}

export default function DocumentInfo({ data, setData }: DocumentInfoProps) {
  const updateField = <K extends keyof DocumentInfoState>(
    field: K,
    value: DocumentInfoState[K]
  ) => {
    setData({ ...data, [field]: value });
  };

  const updateShareRow = (index: number, field: keyof ShareCertificateRow, value: string) => {
    const clone = [...data.shareCertificates];
    clone[index] = { ...clone[index], [field]: value };
    updateField("shareCertificates", clone);
  };

  const updateOCRow = (index: number, value: string) => {
    const clone = [...data.ocRecords];
    clone[index] = { ...clone[index], receiptDate: value };
    updateField("ocRecords", clone);
  };

  const addShareRow = () =>
    updateField("shareCertificates", [
      ...data.shareCertificates,
      { certificateNo: "", issueDate: "", from: "", to: "" },
    ]);

  const addOCRow = () =>
    updateField("ocRecords", [...data.ocRecords, { receiptDate: "" }]);

  // Reset arrays if user selects "no" or "NA"
  useEffect(() => {
    if (data.sharedCertificateIssued !== "yes") updateField("shareCertificates", []);
    if (data.ocReceived !== "yes") updateField("ocRecords", []);
  }, [data.sharedCertificateIssued, data.ocReceived]);

  return (
    <div className="border h-[48%] w-[49%]">
      {/* SHARE CERTIFICATE QUESTION */}
      <div className="w-full flex border-b items-center">
        <div className="w-[50%] p-4 border-r">
          <label>Is Shared Certificate issued to members?:</label>
        </div>
        <div className="w-[50%] p-2">
          <select
            className="w-full p-2 border"
            value={data.sharedCertificateIssued}
            onChange={(e) => updateField("sharedCertificateIssued", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* SHARE CERTIFICATE DYNAMIC ROWS */}
      {data.sharedCertificateIssued === "yes" &&
        data.shareCertificates.map((row, index) => (
          <div key={index} className="border-b">
            <div className="flex border-y">
              <div className="w-[50%] p-4">Share Certificate No.:</div>
              <div className="w-[50%] p-2 border-l">
                <input
                  className="border p-1 w-full"
                  value={row.certificateNo}
                  onChange={(e) => updateShareRow(index, "certificateNo", e.target.value)}
                />
              </div>
            </div>

            <div className="flex border-y">
              <div className="w-[50%] p-4">Date of Issue:</div>
              <div className="w-[50%] p-2 border-l">
                <input
                  className="border p-1 w-full"
                  value={row.issueDate}
                  onChange={(e) => updateShareRow(index, "issueDate", e.target.value)}
                />
              </div>
            </div>

            <div className="flex border-y">
              <div className="w-[50%] p-4">Distinctive No.:</div>
              <div className="w-[50%] p-2 border-l">
                <div>
                  <label>From:</label>
                  <input
                    className="border p-1 w-full"
                    value={row.from}
                    onChange={(e) => updateShareRow(index, "from", e.target.value)}
                  />
                </div>
                <div>
                  <label>To:</label>
                  <input
                    className="border p-1 w-full"
                    value={row.to}
                    onChange={(e) => updateShareRow(index, "to", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

      {data.sharedCertificateIssued === "yes" && (
        <button className="p-2 bg-gray-200 border w-full" onClick={addShareRow}>
          Add More Share Certificate
        </button>
      )}

      {/* OC SECTION */}
      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">OC Received:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-2 border"
            value={data.ocReceived}
            onChange={(e) => updateField("ocReceived", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* OC DYNAMIC ROWS */}
      {data.ocReceived === "yes" &&
        data.ocRecords.map((row, index) => (
          <div key={index} className="flex border-b">
            <div className="w-[50%] p-4">Date of Receipt:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={row.receiptDate}
                onChange={(e) => updateOCRow(index, e.target.value)}
              />
            </div>
          </div>
        ))}

      {data.ocReceived === "yes" && (
        <button className="p-2 bg-gray-200 border w-full" onClick={addOCRow}>
          Add More OC Record
        </button>
      )}

      {/* STATIC FIELDS */}
      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">Confirming Party:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-1 border"
            value={data.confirmingParty}
            onChange={(e) => updateField("confirmingParty", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">Is Any Chain Documents Missing:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-1 border"
            value={data.chainDocumentsMissing}
            onChange={(e) => updateField("chainDocumentsMissing", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>

      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">Is There Any Death of Owner:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-1 border"
            value={data.deathOfOwner}
            onChange={(e) => updateField("deathOfOwner", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>

      <div className="w-full flex">
        <div className="w-[50%] p-4">Is There Any Specific Document(s):</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-1 border"
            value={data.specificDocuments}
            onChange={(e) => updateField("specificDocuments", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>
    </div>
  );
}

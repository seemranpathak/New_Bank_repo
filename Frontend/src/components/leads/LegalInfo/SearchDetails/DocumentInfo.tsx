// DocumentInfo.tsx
import { useEffect } from "react";

export interface ShareCertificateRow {
  share_certificate_no: string;
  date_of_issue: string;
  from: string;
  to: string;
}

export interface OCRow {
  receipt_date: string;
}

export interface DocumentInfoState {
  share_certificates: ShareCertificateRow[];
  OC_details: OCRow[];
  share_certificate_issued: string;
  OC_received: string;
  confirming_party: string;
  missing_chain_documents: string;
  death_of_owner: string;
  specific_documents: string;
}

export interface DocumentInfoProps {
  data: DocumentInfoState;
  setData: (patch: Partial<DocumentInfoState>) => void;
}

export default function DocumentInfo({ data, setData }: DocumentInfoProps) {
  const updateField = <K extends keyof DocumentInfoState>(
    field: K,
    value: DocumentInfoState[K]
  ) => {
    setData({ ...data, [field]: value });
  };

  const updateShareRow = (index: number, field: keyof ShareCertificateRow, value: string) => {
    const clone = [...data.share_certificates];
    clone[index] = { ...clone[index], [field]: value };
    updateField("share_certificates", clone);
  };

  const updateOCRow = (index: number, value: string) => {
    const clone = [...data.OC_details];
    clone[index] = { ...clone[index], receipt_date: value };
    updateField("OC_details", clone);
  };

  const addShareRow = () =>
    updateField("share_certificates", [
      ...data.share_certificates,
      { share_certificate_no: "", date_of_issue: "", from: "", to: "" },
    ]);

  const addOCRow = () =>
    updateField("OC_details", [...data.OC_details, { receipt_date: "" }]);

  useEffect(() => {
    if (data.share_certificate_issued !== "yes") updateField("share_certificates", []);
    if (data.OC_received !== "yes") updateField("OC_details", []);
  }, [data.share_certificate_issued, data.OC_received]);

  return (
    <div className="border h-[48%] w-[49%]">
      {/* SHARE CERTIFICATE QUESTION */}
      <div className="w-full flex border-b items-center">
        <div className="w-[50%] p-4 border-r">
          <label>Is Share Certificate issued to members?:</label>
        </div>
        <div className="w-[50%] p-2">
          <select
            className="w-full p-2 border"
            value={data.share_certificate_issued}
            onChange={(e) => updateField("share_certificate_issued", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* SHARE CERTIFICATE DYNAMIC ROWS */}
      {data.share_certificate_issued === "yes" &&
        data.share_certificates.map((row, index) => (
          <div key={index} className="border-b">
            <div className="flex border-y">
              <div className="w-[50%] p-4">Share Certificate No.:</div>
              <div className="w-[50%] p-2 border-l">
                <input
                  className="border p-1 w-full"
                  value={row.share_certificate_no}
                  onChange={(e) => updateShareRow(index, "share_certificate_no", e.target.value)}
                />
              </div>
            </div>

            <div className="flex border-y">
              <div className="w-[50%] p-4">Date of Issue:</div>
              <div className="w-[50%] p-2 border-l">
                <input
                  className="border p-1 w-full"
                  value={row.date_of_issue}
                  onChange={(e) => updateShareRow(index, "date_of_issue", e.target.value)}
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

      {data.share_certificate_issued === "yes" && (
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
            value={data.OC_received}
            onChange={(e) => updateField("OC_received", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* OC DYNAMIC ROWS */}
      {data.OC_received === "yes" &&
        data.OC_details.map((row, index) => (
          <div key={index} className="flex border-b">
            <div className="w-[50%] p-4">Date of Receipt:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={row.receipt_date}
                onChange={(e) => updateOCRow(index, e.target.value)}
              />
            </div>
          </div>
        ))}

      {data.OC_received === "yes" && (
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
            value={data.confirming_party}
            onChange={(e) => updateField("confirming_party", e.target.value)}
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
            value={data.missing_chain_documents}
            onChange={(e) => updateField("missing_chain_documents", e.target.value)}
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
            value={data.death_of_owner}
            onChange={(e) => updateField("death_of_owner", e.target.value)}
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
            value={data.specific_documents}
            onChange={(e) => updateField("specific_documents", e.target.value)}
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

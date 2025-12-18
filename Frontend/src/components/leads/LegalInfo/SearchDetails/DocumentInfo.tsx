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
  data: DocumentInfoState[];
  setData: (val: DocumentInfoState[]) => void;
}

export default function DocumentInfo({ data, setData }: DocumentInfoProps) {
  const updateField = <K extends keyof DocumentInfoState>(
    field: K,
    value: DocumentInfoState[K]
  ) => {
    setData({ ...data, [field]: value });
  };

  // Maintain single static rows
  {data.map((row)=>{
  useEffect(() => {
      if (row.share_certificate_issued === "yes") {
        if (row.share_certificates.length === 0) {
          updateField("share_certificates", [
            { share_certificate_no: "", date_of_issue: "", from: "", to: "" },
          ]);
        }
      } else {
        updateField("share_certificates", []);
      }
      
      if (row.OC_received === "yes") {
      if (row.OC_details.length === 0) {
        updateField("OC_details", [{ receipt_date: "" }]);
      }
    } else {
      updateField("OC_details", []);
    }
  }, [row.share_certificate_issued, row.OC_received]);
}
)}
  
  return (
    <div className="border h-[48%] w-[49%]">
      {data.map((row)=>(
        <div>
                <div className="w-full flex border-b items-center">
        <div className="w-[50%] p-4 border-r">
          <label>Is Share Certificate issued to members?:</label>
        </div>
        <div className="w-[50%] p-2">
          <select
            className="w-full p-2 border"
            value={row.share_certificate_issued}
            onChange={(e) => updateField("share_certificate_issued", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* STATIC ONE-ROW SHARE CERTIFICATE FIELDS */}
      {row.share_certificate_issued === "yes" && (
        <div className="border-b">
          <div className="flex border-y">
            <div className="w-[50%] p-4">Share Certificate No.:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={row.share_certificates[0]?.share_certificate_no || ""}
                onChange={(e) => {
                  const sc = [{
                    ...row.share_certificates[0],
                    share_certificate_no: e.target.value,
                  }];
                  updateField("share_certificates", sc);
                }}
              />
            </div>
          </div>

          <div className="flex border-y">
            <div className="w-[50%] p-4">Date of Issue:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={row.share_certificates[0]?.date_of_issue || ""}
                onChange={(e) => {
                  const sc = [{
                    ...row.share_certificates[0],
                    date_of_issue: e.target.value,
                  }];
                  updateField("share_certificates", sc);
                }}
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
                  value={row.share_certificates[0]?.from || ""}
                  onChange={(e) => {
                    const sc = [{
                      ...row.share_certificates[0],
                      from: e.target.value,
                    }];
                    updateField("share_certificates", sc);
                  }}
                />
              </div>
              <div>
                <label>To:</label>
                <input
                  className="border p-1 w-full"
                  value={row.share_certificates[0]?.to || ""}
                  onChange={(e) => {
                    const sc = [{
                      ...row.share_certificates[0],
                      to: e.target.value,
                    }];
                    updateField("share_certificates", sc);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OC RECEIVED */}
      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">OC Received:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-2 border"
            value={row.OC_received}
            onChange={(e) => updateField("OC_received", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* STATIC ONE-ROW OC FIELDS */}
      {row.OC_received === "yes" && (
        <div className="flex border-b">
          <div className="w-[50%] p-4">Date of Receipt:</div>
          <div className="w-[50%] p-2 border-l">
            <input
              className="border p-1 w-full"
              value={row.OC_details[0]?.receipt_date || ""}
              onChange={(e) => {
                const oc = [{ receipt_date: e.target.value }];
                updateField("OC_details", oc);
              }}
            />
          </div>
        </div>
      )}

      {/* STATIC FIELDS */}
      <div className="w-full flex border-b">
        <div className="w-[50%] p-4">Confirming Party:</div>
        <div className="w-[50%] p-2 border-l">
          <select
            className="w-full p-1 border"
            value={row.confirming_party}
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
            value={row.missing_chain_documents}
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
            value={row.death_of_owner}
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
            value={row.specific_documents}
            onChange={(e) => updateField("specific_documents", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>
        </div>
      ))}
    </div>
  );
}

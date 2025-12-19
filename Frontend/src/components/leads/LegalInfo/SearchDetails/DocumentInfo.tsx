

export interface ShareCertificateState {
  share_certificate_no: string;
  date_of_issue: string;
  from: string;
  to: string;
}

export interface OCState {
  receipt_date: string;
}

export interface DocumentInfoState {
  share_certificates: ShareCertificateState;
  OC_details: OCState;
  share_certificate_issued: string;
  OC_received: string;
  confirming_party: string;
  missing_chain_documents: string;
  death_of_owner: string;
  specific_documents: string;
}

export interface DocumentInfoProps {
  data: DocumentInfoState;
  setData: (val: DocumentInfoState) => void;
}

export default function DocumentInfo({ data, setData }: DocumentInfoProps) {

  const updateField = <K extends keyof DocumentInfoState>(
    field: K,
    value: DocumentInfoState[K]
  ) => {
    setData({ ...data , [field]: value });
  };


  return (
    <div className="border h-[48%] w-[49%]">

        <div>
        <div className="w-full flex border-b items-center">
        <div className="w-[50%] p-4 border-r">
          <label>Is Share Certificate issued to members?:</label>
        </div>
        <div className="w-[50%] p-2">
          <select
            className="w-full p-2 border"
            value={data?.share_certificate_issued}
            onChange={(e) => updateField("share_certificate_issued", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* STATIC ONE-data? SHARE CERTIFICATE FIELDS */}
      {data?.share_certificate_issued === "yes" && (
        <div className="border-b">
          <div className="flex border-y">
            <div className="w-[50%] p-4">Share Certificate No.:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={data?.share_certificates?.share_certificate_no || ""}
                onChange={(e) => {
                  updateField("share_certificates", {
                    ...data.share_certificates,
                    share_certificate_no: e.target.value,
                  });
                }}
              />
            </div>
          </div>

          <div className="flex border-y">
            <div className="w-[50%] p-4">Date of Issue:</div>
            <div className="w-[50%] p-2 border-l">
              <input
                className="border p-1 w-full"
                value={data?.share_certificates?.date_of_issue || ""}
                onChange={(e) => {
                    updateField("share_certificates", {
                      ...data.share_certificates,
                      date_of_issue: e.target.value,
                    });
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
                  value={data?.share_certificates?.from || ""}
                  onChange={(e) => {
                    updateField("share_certificates", {
                      ...data.share_certificates,
                      from: e.target.value,
                    });
                  }}
                />
              </div>
              <div>
                <label>To:</label>
                <input
                  className="border p-1 w-full"
                  value={data?.share_certificates?.to || ""}
                  onChange={(e) => {
                  updateField("share_certificates", {
                    ...data.share_certificates,
                    to: e.target.value,
                  });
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
            value={data?.OC_received}
            onChange={(e) => updateField("OC_received", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {/* STATIC ONE-data? OC FIELDS */}
      {data?.OC_received === "yes" && (
        <div className="flex border-b">
          <div className="w-[50%] p-4">Date of Receipt:</div>
          <div className="w-[50%] p-2 border-l">
            <input
              className="border p-1 w-full"
              value={data?.OC_details?.receipt_date || ""}
              onChange={(e) => {
                updateField("OC_details", {receipt_date :e.target.value});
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
            value={data?.confirming_party}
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
            value={data?.missing_chain_documents}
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
            value={data?.death_of_owner}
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
            value={data?.specific_documents}
            onChange={(e) => updateField("specific_documents", e.target.value)}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>
        </div>
    </div>
  );
}

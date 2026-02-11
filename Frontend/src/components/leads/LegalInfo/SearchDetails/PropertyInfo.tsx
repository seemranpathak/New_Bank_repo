import { useState, useEffect } from "react";

export interface PropertyInfoProps {
  data: PropertyInfoState | null;
  setData: (val: PropertyInfoState) => void;
}

export interface CertifiedCopyDetails {
  applied: string;
  received: string;
  application_date: string;
  applicant_name: string;
}

export interface TitleClearDetails {
  advocate_firm_name: string;
  date_of_LSR: string;
}

export interface SocietyDetails {
  society_name: string;
  society_registration_date: string;
}

export interface PropertyInfoState {
  certified_copy_required: string;
  certified_copy_details?: CertifiedCopyDetails;

  purchased_from: string;
  purchased_from_name?: string;

  is_title_clear: string;
  title_clear_details?: TitleClearDetails;

  property_status: string;

  municipal_jurisdiction: string;

  is_society_formed: string;
  society_details?: SocietyDetails;
}

export default function PropertyInfo({ data, setData }: PropertyInfoProps) {
  const [info, setInfo] = useState<PropertyInfoState>({
    certified_copy_required: "",
    purchased_from: "",
    is_title_clear: "",
    property_status: "",
    municipal_jurisdiction: "",
    is_society_formed: "",
  });



  useEffect(() => {
    setData(info);
  }, [info]);
  
  useEffect(() => {
    if (data) {
      setInfo(data);
    }
  }, [data]);
  

  const update = (field: keyof PropertyInfoState, value: any) => {
    setInfo((prev) => ({ ...prev, [field]: value }));
  };

  if (!data) console.log("data not found")
  return (
    <div className="border min-h-[48%] w-[49%]">

      {/* CERTIFIED COPY REQUIRED */}
      <div className="w-full flex border-b items-center">
        <div className="w-1/2 p-4">Certified True Copy Required?:</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-2 border"
            value={info.certified_copy_required}
            onChange={(e) => {
              const v = e.target.value;
              update("certified_copy_required", v);

              if (v === "yes") {
                update("certified_copy_details", {
                  applied: "",
                  received: "",
                  application_date: "",
                  applicant_name: "",
                });
              } else {
                update("certified_copy_details", undefined);
              }
            }}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {info.certified_copy_details && (
        <div>
          {/* Applied */}
          <div className="flex border-b">
            <div className="w-1/2 p-4">Certified True Copy Applied?:</div>
            <div className="w-1/2 p-2 border-l">
              <select
                className="w-full p-2 border"
                value={info.certified_copy_details.applied}
                onChange={(e) =>
                  update("certified_copy_details", {
                    ...info.certified_copy_details!,
                    applied: e.target.value,
                  })
                }
              >
                <option value="">---</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="NA">NA</option>
              </select>
            </div>
          </div>

          {/* Received */}
          <div className="flex border-b">
            <div className="w-1/2 p-4">Certified Received?:</div>
            <div className="w-1/2 p-2 border-l">
              <select
                className="w-full p-2 border"
                value={info.certified_copy_details.received}
                onChange={(e) =>
                  update("certified_copy_details", {
                    ...info.certified_copy_details!,
                    received: e.target.value,
                  })
                }
              >
                <option value="">---</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="NA">NA</option>
              </select>
            </div>
          </div>

          {/* Application Date */}
          <div className="flex border-b">
            <div className="w-1/2 p-4">Date of Application:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.certified_copy_details.application_date}
                onChange={(e) =>
                  update("certified_copy_details", {
                    ...info.certified_copy_details!,
                    application_date: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Applicant Name */}
          <div className="flex border-b">
            <div className="w-1/2 p-4">Name of Applicant:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.certified_copy_details.applicant_name}
                onChange={(e) =>
                  update("certified_copy_details", {
                    ...info.certified_copy_details!,
                    applicant_name: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* PURCHASED FROM */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">Property Purchased from:</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-2 border"
            value={info.purchased_from}
            onChange={(e) => {
              const v = e.target.value;
              update("purchased_from", v);

              if (v !== "") {
                update("purchased_from_name", "");
              } else {
                update("purchased_from_name", undefined);
              }
            }}
          >
            <option value="">---</option>
            <option value="Builder">Builder</option>
            <option value="Resale">Resale</option>
            <option value="Mhada Alloted">Mhada Alloted</option>
            <option value="CIDCO Alloted">CIDCO Alloted</option>
            <option value="Farmer">Farmer</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {info.purchased_from_name !== undefined && (
        <div className="flex border-b">
          <div className="w-1/2 p-4">Name of Present Owner:</div>
          <div className="w-1/2 p-2 border-l">
            <input
              className="border p-1 w-full"
              type="text"
              value={info.purchased_from_name}
              onChange={(e) => update("purchased_from_name", e.target.value)}
            />
          </div>
        </div>
      )}

      {/* TITLE CLEAR */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">Is Title Clear?</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-1 border"
            value={info.is_title_clear}
            onChange={(e) => {
              const v = e.target.value;
              update("is_title_clear", v);

              if (v === "yes") {
                update("title_clear_details", {
                  advocate_firm_name: "",
                  date_of_LSR: "",
                });
              } else {
                update("title_clear_details", undefined);
              }
            }}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {info.title_clear_details && (
        <div>
          <div className="flex border-b">
            <div className="w-1/2 p-4">Advocate Firm:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.title_clear_details.advocate_firm_name}
                onChange={(e) =>
                  update("title_clear_details", {
                    ...info.title_clear_details!,
                    advocate_firm_name: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="flex border-b">
            <div className="w-1/2 p-4">Date of LSR:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.title_clear_details.date_of_LSR}
                onChange={(e) =>
                  update("title_clear_details", {
                    ...info.title_clear_details!,
                    date_of_LSR: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* PROPERTY STATUS */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">Status of Property:</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-1 border"
            value={info.property_status}
            onChange={(e) => update("property_status", e.target.value)}
          >
            <option value="">---</option>
            <option value="Under Construction">Under Construction</option>
            <option value="Ready Possession">Ready Possession</option>
          </select>
        </div>
      </div>

      {/* MUNICIPALITY */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">Property Located in Municipal Jurisdiction:</div>
        <div className="w-1/2 p-2 border-l">
          <input
            className="border p-1 w-full"
            type="text"
            value={info.municipal_jurisdiction}
            onChange={(e) => update("municipal_jurisdiction", e.target.value)}
          />
        </div>
      </div>

      {/* SOCIETY */}
      <div className="w-full flex border-b">
        <div className="w-1/2 p-4">Is Society Formed?:</div>
        <div className="w-1/2 p-2 border-l">
          <select
            className="w-full p-1 border"
            value={info.is_society_formed}
            onChange={(e) => {
              const v = e.target.value;
              update("is_society_formed", v);

              if (v === "yes") {
                update("society_details", {
                  society_name: "",
                  society_registration_date: "",
                });
              } else {
                update("society_details", undefined);
              }
            }}
          >
            <option value="">---</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="NA">NA</option>
          </select>
        </div>
      </div>

      {info.society_details && (
        <div>
          <div className="flex border-y">
            <div className="w-1/2 p-4">Name of Society:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.society_details.society_name}
                onChange={(e) =>
                  update("society_details", {
                    ...info.society_details!,
                    society_name: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="flex border-b">
            <div className="w-1/2 p-4">Date of Registration:</div>
            <div className="w-1/2 p-2 border-l">
              <input
                className="border p-1 w-full"
                type="text"
                value={info.society_details.society_registration_date}
                onChange={(e) =>
                  update("society_details", {
                    ...info.society_details!,
                    society_registration_date: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

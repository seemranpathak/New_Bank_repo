import { useEffect, useState } from "react";
import { useLeadContext } from "../context/LeadContext";
import { supabase } from "../supabase";

interface Users {
    companyname: string,
    companyzone: string,
    companybranch: string,
    add1: string,
    add2: string
  }

export default function InterimSearchReport() {
    const { lead } = useLeadContext();
    const [legal, setLegal] = useState<any>(null);
    const [user, setUser] = useState<Users | null>(null)
    const [loading, setLoading] = useState(true);

    let CurrentYear = new Date().getFullYear();
    let PrevYear = CurrentYear - 1;
    let CurrentDate = new Date().toDateString();

    useEffect(() => {
        if (!lead?.leadid) return;

        const fetchLegalInfo = async () => {
            if (!lead?.leadid) {
                console.error("Lead ID not found");
                return;
            }

            try {
                setLoading(true);

                // Get Supabase session token
                const { data: { session } } = await supabase.auth.getSession();
                const token = session?.access_token;
                if (!token) throw new Error("Not authenticated");

                // Call edge function
                const res = await fetch(
                    "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Legalinfo_manager",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            action: "getLegalInfo",
                            leadid: lead.leadid,
                        }),
                    }
                );

                // Parse JSON safely
                const result = await res.json().catch(() => null);
                if (!result) throw new Error("Invalid JSON response from server");

                if (!res.ok) throw new Error(result.error || "Failed to fetch legal info");

                if (!result.legalinfo) {
                    console.warn("No legal info found for this lead");
                    setLegal(null);
                    return;
                }

                // Set legal info state
                setLegal(result.legalinfo);

            } catch (err: any) {
                console.error("Error fetching legal info:", err.message || err);
            } finally {
                setLoading(false);
            }
        };
        fetchLegalInfo();
    }, [lead?.leadid]);

    const search = legal?.search ?? {};
    // const titleClear = legal.is_title_clear ?? {};
    const searches = Object.values(legal?.searches ?? []);

    const years: number[] = [];

        for (let index = search.search_period_from; index <= search.search_period_to; index++) {
            years.push(index);
        }

    
    
  return (
      <main className="font-['Times_New_Roman',Times,serif] border border-black m-2">
        <section className=" w-full text-[16px] flex">
              <span className="w-1/2 p-3 border-r border-black"><p>Ref. No.: {lead?.leadid} / Year {PrevYear}-{CurrentYear}</p></span>
              <span className="text-end w-1/2 p-3"><p>Date: {CurrentDate}</p></span>
        </section>
        <section>
            <h1 className="text-center font-bold text-black w-full border-y border-black py-2 text-[19px] ">SEARCH REPORT</h1>
        </section>
        <section className="w-full min-h-[100vh] flex flex-col">
            <div className="w-[100%] border-b border-black flex">
                <div className=" border-r border-black w-[10%] p-3"><p>Account:</p></div>
                <div className=" w-[90%] p-3"></div>
            </div>
            <div className="w-[100%] border-b border-black flex">
                <div className=" border-r border-black w-[10%] p-3"><p>BO:</p></div>
                <div className=" w-[90%] p-3"></div>
            </div>
            <div className="w-[100%] border-b border-black flex min-h-[45px]">
                <div className=" border-r border-black w-[10%] p-3"><p></p></div>
                <div className=" w-[90%] p-3 space-y-4">
                      <h4 className="font-bold text-center mb-10">Search Report relates to searches made in:</h4>
                      <span className="flex">
                        <p className="mr-2">a{")"}</p>
                        <p>Sub-Registrar office : YES</p>
                      </span>
                      <span className="flex">
                        <p className="mr-2">b{")"}</p>
                        <p>Registrar of Companies : NO/YES/NA</p>
                      </span>
                      <span className="flex">
                        <p className="mr-2">c{")"}</p>
                        <p>Courts : NO/YES/NA</p>
                      </span>

                      <div className="s">
                        <div className="flex">
                            <p className="mr-2">d{")"}</p>
                            <p>Other Offices:</p>
                        </div>                      
                        <div className="flex mb-6">
                            <p className="mx-2">1{")"}</p>
                              <p>Office of the Co-operative Society : NO/YES/NA </p>
                        </div>                      
                        <div className="flex">
                            <p className="mx-2">2{")"}</p>
                            <p>____________ Development Authority : NO/YES/NA</p>
                        </div>                      
                        <div className="">
                              <p className="">(DDA/HUDA/MAHADA/CIDCO and the like).</p>
                        </div>                      
                      </div>

                      <div className="">
                        <div className="flex">
                            <p className="mr-2">e{")"}</p>
                            <p>Any other Documents:</p>
                        </div>                      
                        <div className="flex mb-3">
                            <p className="mx-2">1{")"}</p>
                              <p>Receipt of Payment of the Municipal Taxes etc. : Bank should obtain the same.</p>
                        </div>                      
                      </div>
                </div>
            </div>

            <div className="w-[100%] border-b border-black flex">
                <div className=" border-r border-black w-[10%] p-3"><p>A.</p></div>
                    <div className=" w-[90%] p-3 space-y-10">
                      <p>Sub Registrar/Registrar of Assurance office at: {search.search_SRO} {search.search_SRO_from ?? 0} to {search.search_SRO_to ?? 15} The encumbrance certificate was obtained from the Sub-Registrar, {search.search_SRO} {search.search_SRO_from ?? 0} to {search.search_SRO_to ?? 15} for the period from {search.search_period_from} to {search.search_period_to} and the same disclosed following encumbrances:</p>

                      <p>(If there is no system of issue of encumbrance certificate in the office of Sub-Registrar, it be stated accordingly).</p>
                      {searches.map((search: any, index: number)=>(
                          <p key={index}>There is no provision under The Maharashtra Registration Rules, 1961 for issuance of encumbrance certificate unlike other states viz.; Karnataka, Andhra Pradesh, Tamilnadu and Union Territory of Dadra and Nagar Haveli. It is pertinent to note that, there is no system of issue of encumbrance certificate and therefore, We have verified online records of Joint Sub Registrar of Assurance offices registrar {search.search_SRO} {search.search_SRO_from ?? 0} to {search.search_SRO_to ?? 15} in required manner, verification was made on {search.searched_by_date} for the period of {search.search_period_from} to {search.search_period_to}, in respect of ---- , within the jurisdiction of {search.district} Distict.</p>                    
                      ))}
                      <div className="space-y-5 mb-10">
                        <p className="text-center font-bold underline mb-4">S C H E D U L E</p>
                        <p className="font-bold ">Searches made /inspection carried out in the sub-Registrar offices disclosed following transactions:-</p>

                        <table className="w-full border border-black">
                            <thead>
                                <tr className="w-full bg-black text-white">
                                    <th className="w-[30%]">YEAR</th>
                                    <th className="w-[70%]">
                                        <p>TRANSACTION</p>
                                        <p>(Sub- Registrar Office, {search.search_SRO} {search.search_SRO_from ?? 0} to {search.search_SRO_to ?? 15})</p>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {years.map((year) => (
                                    <tr key={year}>
                                        <td className="border-r border-b border-black p-3">
                                            {year}
                                        </td>
                                        <td className="border-b border-black p-3">NIL</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                      </div>
                    </div>
                </div>
            <div className="w-[100%] border-b border-black flex">
                  <div className=" border-r border-black w-[10%] p-3"><p>B.</p></div>
                  <div className=" w-[90%] p-3 ">
                      <b>
                          The Ownership of the property being of an , therefore search was not conducted in the offices of the registrar of companies:-
                      </b>
                      <div className="border border-black mt-10">
                        <div className="w-full border-b border-black flex">
                            <div className="w-1/2 border-r border-black p-3">ROC</div>
                            <div className="w-1/2 p-3"> Information</div>
                        </div>
                        <div className="w-full flex">
                            <div className="w-1/2 border-r border-black p-3">NA</div>
                            <div className="w-1/2 p-3">NA</div>
                        </div>
                      </div>
                  </div>
            </div>
            <div className="w-[100%] border-b border-black flex">
                  <div className=" border-r border-black w-[10%] p-3"><p>C.</p></div>
                  <div className=" w-[90%] p-3 space-y-10">
                      <p>
                          Inspection of court records disclosed:
                      </p>

                      <p>
                        (This may detail suit pending, decrees, Attachment before judgment injunction, appointment of Receiver, Appoint of Liquidator)
                      </p>
                      <div>
                        <table className="border border-black w-full">
                            <thead >
                                <tr className="bg-black text-white">
                                    <th className="text-start w-[33%] p-2">Name of Court</th>
                                    <th className="text-start  w-[33%] p-2">Date of Order</th>
                                    <th className="text-start w-[33%] p-2">Nature of order</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-black">
                                    <td className="p-3 border-r border-black">High Court</td>
                                    <td className="border-r border-black p-3">---</td>
                                    <td className="p-3">---</td>
                                </tr>
                                <tr className="border-b border-black">
                                    <td className="p-3 border-r border-black">Supreme Court of India</td>
                                    <td className="border-r border-black p-3">---</td>
                                    <td className="p-3">---</td>
                                </tr>
                            </tbody>
                        </table>
                        <p className="mt-5 mb-2">The documents provided to me has not disclosed any type litigation pending in respect of caption property.</p>
                      </div>
                  </div>
            </div>
            <div className="w-[100%] border-b border-black flex">
                  <div className=" border-r border-black w-[10%] p-3"><p>D.</p></div>
                  <div className=" w-[90%] p-3"></div>
            </div>
            <div className="w-[100%] border-b border-black flex">
                  <div className=" border-r border-black w-[10%] p-3"><p>E.</p></div>
                  <div className=" w-[90%] p-3"></div>
            </div>
        </section>
    </main>
  )
}


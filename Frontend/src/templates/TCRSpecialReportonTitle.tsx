import { useEffect, useState } from "react";
import { useLeadContext } from "../context/LeadContext";
import { supabase } from "../supabase";

interface Owner {
  name: string;
}

interface ChainOfDocuments {
  document_date: string;
  seen: string;
  original_copy: string;
  registered: string;
  document_type: string;
  seller_or_executor_name: string;
  purchaser_or_executor_name: string;
  registration_date: string;
  SRO_office: string;
  SRO_no: string;
  receipt_no: string;
}


export default function TCRSpecialReportonTitle() {
    const { lead } = useLeadContext();
    const [legal, setLegal] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const CurrentYear = new Date().getFullYear();
    const PrevYear = CurrentYear - 1;
    const CurrentDate = new Date();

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
        const { data: {session} } = await supabase.auth.getSession();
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
    
      if (loading) return <p>Loading legal info...</p>;
      if (!legal) return <p>No legal info found</p>;
    
    const owners: Owner[] = Object.values(legal.owners ?? {});
    const property = legal?.property ?? {};
    const propertyInfo = legal?.propertyInfo ?? {};
    // const search = legal?.search ?? {};
    const searchInfo = legal?.search?.searchInfo?? {};
    const chain_of_documents: ChainOfDocuments[] = Object.values(legal.chain_of_documents ?? {});
    // const bankPrecautions: string[] = legal.bank_precautions ?? [];
    let idx = 1;
    
    
  return (
    <main className="font-['Times_New_Roman',Times,serif] border m-2 border-black min-h-screen">
      <section className="">
        <h1 className="text-xl font-bold text-center py-2 border-b border-black ">SPECIAL REPORT ON TITLE</h1>
      </section>
      <section className="flex border-b border-black">
        <span className="w-1/2 p-2 border-r border-black"><p>Ref. No.: {lead?.leadid} / Year {PrevYear}-{CurrentYear}</p></span>
        <span className="text-end w-1/2 p-2"><p>Date: {CurrentDate.toLocaleDateString()}</p></span>
      </section>
      <section className="border-b border-black">
        <div className="p-2 min-h-[130px]">RE:- Property situated at {property.address}</div>
        {owners.map((owner: any, index: number)=>(
          <div className="p-2 min-h-[130px]">Owned by:- {index+1}{")"}{owner.name}</div>
        ))}
      </section>
      <section className="border-b border-black flex">
        <span className="w-1/2 border-r border-black text-center py-2">Aspects to be considered</span>  
        <span className="w-1/2 text-center py-2">COUNCEL'S STATEMENT</span>  
      </section>
      <section className="border-b border-black py-1">
        <span className="text-xl font-bold p-2 ">A. PARTICULARS</span>
      </section>
      {owners.map((owner: any, index:number)=>(
        <section className="border-b border-black w-full h-auto ">
          <div className="w-full flex border-black border-b min-h-[30px]">
            <div className="w-[5%] text-center">{index+1}.</div>
            <div className="w-[40%] border-x border-black px-2">	Name of the Borrower with address:</div>
            <div className="w-[55%] ">
              <div className="min-h-[100px] px-2">{index+1}{")"}{owner.name}</div>
              <div className="px-2">Current Address:{owner.address}</div>
            </div>
          </div>
          <div className="w-full flex border-black border-b min-h-[30px]">
            <div className="w-[5%] text-center">{index+1}.</div>
            <div className="w-[40%] border-x border-black px-2">Address of Property:</div>
            <div className="w-[55%] ">
              <div className="min-h-[100px] px-2">{index+1}{")"}{owner.name}</div>
              <div className="px-2">Current Address:{owner.address}</div>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-black border-b">
            <div className="w-[5%] text-center">{index+1}.</div>
            <div className="w-[40%] border-x border-black px-2">Name of the person offering Mortgage with percentage / constitution and address:</div>
            <div className="w-[55%] px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] text-center"></div>
            <div className="w-[40%] border-x border-black px-2">	Owner As per title deed -</div>
            <div className="w-[55%] px-2">{index+1}{")"}{owner.name}</div>
          </div>
          <div className="w-full flex min-h-[30px]">
            <div className="w-[5%] text-center"></div>
            <div className="w-[40%] border-x border-black px-2">Owner As per present position -</div>
            <div className="w-[55%] px-2">{index+1}{")"}{owner.name}</div>
          </div>
        </section>
      ))}
      <section className="">
        <span className="text-xl font-bold p-2">B. INVESTIGATION</span>
      </section>

      {chain_of_documents.map((document:any)=>{
        let index: number = 0;
      return(
        <section className="py-1 border-b border-black">
          <div className="w-full flex min-h-[30px] border-black border-y">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">Details of the title deeds/documents (including Link Deeds/Parent Deeds) to be deposited for creation of the mortgage (with full particulars regarding nature of document, date of execution and details of registration):
            </div>
            <div className="w-[55%] min-h-full px-2">
          <p>{index + 1}{")"} {document.original_copy} {document.registered} {document.document_type} dated {document.document_date}, executed between {document.seller_or_executor_name} as "SELLER" and {document.purchaser_or_executor_name} "PURCHASER", registered with {document.SRO_office} SRO office on {document.registration_date}, under serial no. {document.receipt_no}, as per terms, condition and consideration state therein.</p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether certified copies have been obtained from the Registrar's office:
            </div>
            <div className="w-[55%] min-h-full px-2">
              {propertyInfo.certified_copy_required === "Yes" ? (
                <p>Certified true copy yet to be compare with original.</p>
              ):(
                <p>Certified True Copy awaited.</p>
              )
              }
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the documents in hand are compared with the certified copies and whether the documents given raise any doubt or suspicion?
            </div>
            <div className="w-[55%] h-full px-2">
              <p>The documents in hand are Xerox. Certified copy of the last title deed is yet to received. We have not yet compared with certified copy with the last original title deed deposited with your branch. We shall issue supplemental Report on comparison of the certified copy with the last original Title Deeds deposited with your Branch.</p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the registration particulars number & date and page particulars as given in the title deed shown to the counsel tally with the particulars as stated in the records of the registrar's office?
            </div>
            <div className="w-[55%] min-h-full px-2">
              <p>The documents in hand are Xerox. Certified copy of the last title deed is yet to be received. We have not yet compared with certified copy with the last original title deed deposited with your branch. We shall issue supplemental Report on comparison of the certified copy with the last original Title Deeds deposited with your Branch.</p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the registration particulars number & date and page particulars as given in the title deed shown to the counsel tally with the particulars as stated in the certified copy as obtained from the registrar's office?
            </div>
            <div className="w-[55%] min-h-full px-2">
              <p>The documents in hand are Xerox. Certified copy of the last title deed is yet to be received. We have not yet compared with certified copy with the last original title deed deposited with your branch. We shall issue supplemental Report on comparison of the certified copy with the last original Title Deeds deposited with your Branch.</p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the photographs of parties as affixed in conveyance deed/title deed tally with the photographs seen in the certified copy as obtained from the registrar's office?
            </div>
            <div className="w-[55%] min-h-full px-2">
              <p>
                The documents in hand are Xerox. Certified copy of the last title deed is yet to be received. We have not yet compared with certified copy with the last original title deed deposited/ to be deposited with your branch. We shall issue supplemental Report on comparison of the certified copy with the last original Title Deeds deposited/to be deposited with your Branch.
              </p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether contents of the as given the title deed tally verbatim with the contents as stated in the certified copy as obtained from the registrar's office? If not, variations be specified. What is its effect?    
            </div>
            <div className="w-[55%] min-h-full px-2">
              <p>
                The documents in hand are Xerox. Certified copy of the last title deed is yet to be received. We have not yet compared with certified copy with the last original title deed deposited with your branch. We shall issue supplemental Report on comparison of the certified copy with the last original Title Deeds deposited with your Branch.
              </p>
            </div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the property has been mutated in the name of the person offering the mortgage?
            </div>
            <div className="w-[55%] min-h-full px-2">This clause is applicable to the land. In the present case the property is a {searchInfo.search_for}. Hence, it is not applicable</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether equitable mortgage can be created at the place where the branch disbursing the loan is situated?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether there is any bar under any local law for creation of the mortgage of the property to be mortgage? (In some States, there are legal restrictions on creation of the mortgage of agricultural property for non-agricultural purposes)
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether there are any restrictions regarding sale of the property to be mortgaged? (In some States, there are restrictions for sale of property to residents outside the State)
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether all the approvals, clearance / sanctions required for creation of the mortgage have been obtained? If not obtained, what are such sanctions, approvals and clearances yet to be obtained.
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the property is ancestral / or under join ownership or the minor is having interest in the property? If so, its effect thereof.
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether the property to be mortgaged has been acquired under Land Acquisiation Act 1894?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether Urban Land Ceiling Act is applicable in the State where the property is located?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              In case of leasehold property, whether permission / NOC from the lessor is required for creation of mortgage? whether permission of the lessor / NOC is obtained?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              What is the rate of sharing of unearned income with lessor, in the event of sale of the property?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether copy of title deed favouring lessor (other than Govt.) is made available to examine the validity of the lease?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether terms & conditions given in the lease deed have been complied with? If any condition is violated, effect thereof.
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether any permission of Income Tax Authorities / Assessing Officer is required under the provisions of Income Tax Act for creation of mortgage or any certificate is to be submitted to the Bank to show that no dues are outstanding to the Income Tax Department?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              In respect of agriculture land, whether land is declared surplus or under consolidation of holdings?
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px] border-b border-black">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether cerfified copies of Revenue Records has been obtained and examined to confirm that no dues are outstanding toward the mortgagor?
              (Copies of revenue record be submitted to the Bank while submitting the Certificate of Title Investigation)
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
          <div className="w-full flex min-h-[30px]">
            <div className="w-[5%] min-h-full text-center">{idx++}.</div>
            <div className="w-[40%] border-x min-h-full border-black px-2">
              Whether that properties which are mortgaged/proposed to be mortgaged are SARFAESI compliant
            </div>
            <div className="w-[55%] min-h-full px-2">{property.address}</div>
          </div>
        </section>
      )})}

    </main>
  )
}

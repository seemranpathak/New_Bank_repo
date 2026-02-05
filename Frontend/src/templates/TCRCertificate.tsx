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
interface Owner {
    name:string;
}

interface ChainOfDocuments{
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

export default function TitleCompleteReportCertificate() {
  const { lead } = useLeadContext();
  const [legal, setLegal] = useState<any>(null);
  const [user, setUser] = useState<Users | null>(null)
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

  const FetchUsers = async () => {
    const {data:{session}} = await supabase.auth.getSession();

    const res = await fetch(
      "https://rqprkcsxvgerispzuaon.supabase.co/functions/v1/Users-fetcher",
      {
        method: "POST",
        headers : {
          "Content-Type" : "application/json",
          Authorization : `Bearer ${session?.access_token}`
        },
        body : JSON.stringify({leadid: lead?.leadid})
      }
    )
    const userData = await res.json();
    if (!userData)
      return setUser(null);
    setUser({
      companyname: userData.user.companyname,
      companyzone: userData.user.companyzone,
      companybranch: userData.user.companybranch,
      add1: userData.user.add1,
      add2: userData.user.add2,
    });
  }

useEffect(() => {
  if (!lead?.leadid) return;
  FetchUsers();
}, [lead?.leadid]);

  if (loading) return <p>Loading legal info...</p>;
  if (!legal) return <p>No legal info found</p>;

const owners: Owner[] = Object.values(legal.owners ?? {});
const property = legal.property ?? {};
const search = legal?.search ?? {};
const chain_of_documents: ChainOfDocuments[] = Object.values(legal.chain_of_documents ?? {});
const bankPrecautions: string[] = legal.bank_precautions ?? [];


  return (
    <div className="w-full min-h-screen p-6 space-y-6 font-['Times_New_Roman',Times,serif]">
        <h4 className="mx-auto w-fit text-[32px] font-['Times_New_Roman',Times,serif]"><b>Certificate</b></h4>
        <h6 className="w-fit mx-auto text-[16px] font-['Times_New_Roman',Times,serif]"><b>ENTRY SERIAL NO:{lead?.leadid} / REGISTER NO {PrevYear}-{CurrentYear} OF YEAR</b></h6>
        <div className="flex justify-between">
            <div>
                <p>To,</p>
                <p>The Chief Manager,</p>
                <p>{user?.companyname || null}</p>
                <p>{user?.companybranch || null}</p>
                <p>{user?.add1 || null}</p>
                <p>{user?.add2 || null}</p>
            </div>
            <div>Date: {CurrentDate.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
            })}</div>
        </div>
        <div>
            <p className="mt-[100px]">Sir,</p>
            <p className="mt-10">Re:- Opinion of Investigation of the title and obtaining search report in respect of the property situated at {property.address}</p>
            <div className="flex mt-10">
                <p className="">Belonging to :-
                </p>
                <div>
                    {owners.map((owner: any, idx: number) => (
                        <p key={idx}>{idx + 1} {") "}{owner.name}</p>
                    ))}
                </div>
            </div>
            <p>
                As requested by your good selves we have conducted investigation of the title and made searches of the registration office and other offices as required in the matter. I/We have answered all the queries in the special report, which is enclosed.
            </p>
            <p>
                I/We hereby certify that the registration particulars-numbers date and page particulars etc., as shown in the original title deed and contents thereof tally with the information as stated in the records of office of Sub Registrar/Registrar of Assurance, as well as   with certified copy of the title deed, which was obtained by us is enclosed with this certificate.
            </p>
            <p>
                I/We further certify that the photograph of previous owner and of intending mortgagor affixed/seen in the title deed tally with records of registration office as well as certified copy of the title deed. (Certified True Copy awaited)
            </p>
            <p>
                Chain of title relating to the property is complete as given in the Annexure hereto.
            </p>
            <p>
                I/We have verified, tallied and compared these documents from the record of the office of Sub-Registrar/ Registrar of assurances and also from the records of other appropriate authorities. (Certified True Copy awaited)
            </p>
            <p>
                1.Missing Notarized Undertaking Cum Bond dated ***Chain of Document Date***, executed between ***Chain Seller / Executor Name*** as “SELLER“ and *** Chain Purchaser / Executor Name*** as “PURCHASER“, registered with Ulhasnagar 15 SRO office on ***Chain Date of Registration ***, under serial no. ***Chain Receipt No.***, as per terms, condition and consideration stated therein.
            </p>
            <p>
                I / We Shall be liable/responsible, if any loss is caused to the Bank due to negligence on my / our part in making the search and bank has the unqualified right to publish my / our name for including in the caution list being maintained by INDIAN BANK’S ASSOCIATION OR RESERVE BANK OF INDIA OR ANY OTHER SUCH BODY for circulation amongst Bank’s Financial institutions.
            </p>
            <p>
                The search report of which is annexed hereto conducted by me/us for the period from {search.search_period_from} to {search.search_period_to} does not disclose any encumbrances/disclose encumbrances as stated therein.
            </p>
            <p>
                  I/We have not given/have given opinion earlier on investigation of title relating to the same property as detailed hereunder: NA
            </p>
            <div>
                <p>{"(a)"} Name of lender :- N.A</p>
                  <p>{"(b)"} Date of opinion & reference no (if any ): N.A</p>
                  <p>{"(c)"}Remark: N.A</p>
            </div>
            <p>
                I/We find following defects/ no defects in the title of the person offering mortgage:- NIL
            </p>
            {owners.map((owner, index: number)=>(
                <p>
                    I/We hereby certify that, subject to what is stated in, {index + 1} {owner.name}, has CLEAR, VALID, MARKETABLE and FREE from all registered adverse encumbrances, title over the above said property and is/are competent to create the EQUITABLE / REGISTERED mortgage.
                </p>
            ))}
            <p className="font-bold">
                The valid mortgage can be created by deposit of the following original title deed the said title deeds are Original and genuine and is/are not duplicate or fake as observed by me:-
            </p>
            {chain_of_documents.map((document, index)=>(
                <div>
                    <p>
                    {index + 1}. Missing Notarized Undertaking Cum Bond dated {document.document_date}, executed between {document.seller_or_executor_name} as “SELLER“ and {document.purchaser_or_executor_name} as “PURCHASER“, registered with {document.SRO_office} {document.SRO_no} SRO office on {document.registration_date}, under serial no. {document.receipt_no}, as per terms, condition and consideration stated therein.
                    </p>
                </div>
            ))}
            <p>
                I/We have returned the copies of the title deeds and other documents handed over to me/us by you.
            </p>
            <p>
                For Proficient Law Junction LLP
            </p>
            <div>
                <p>
                    Authorised Signatory
                </p>
                <p>Name:</p>
                <p>Date:</p>
            </div>
            <p>
                Precaution to be taken by branch:
                {bankPrecautions.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </p>
        </div>
    </div>
  )
}

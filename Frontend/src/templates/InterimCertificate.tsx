import { useEffect, useState } from "react";
import { useLeadContext } from "../context/LeadContext";
import { supabase } from "../supabase";

interface Users{
  companyname: string,
  companyzone: string,
  companybranch: string,
  add1: string,
  add2: string
}

export default function InterimCertificate() {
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

  // now your dynamic rendering logic here, same as before
  const owners = Object.values(legal.owners ?? []);
  const search = legal.search ?? {};
  const property = legal.property ?? {};
  const titleClear = legal.is_title_clear ?? {};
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
        </div>

      <p>
        As requested by your good selves I / we have conducted investigation of the title and made searches in the online records of the registration office {search.search_SRO} {search.search_SRO_from} as required, for a period of {search.search_period} Years, from {search.search_period_from} to {search.search_period_to} in respect of ______________ for {property.address} The search notes is enclosed herewith.<br /><br /> <br/>
        <br/>
        <span>
          I/ We have also perused the copy of the title certification dated {titleClear.title_clear_details?.date_of_LSR || "-"} issued by {titleClear.title_clear_details?.advocate_firm_name || "-"}, panel advocate of Punjab national Bank, who has certified the title of the,
          {owners.map((owner: any, idx: number) => (
            <span key={idx}>{" "}{owner.name}</span>
          ))}
        </span> has clear, valid and marketable title over the above said propety {/*{search.search_for || "-"} */}and is/are competent to create the registered / equitable mortgage.
        </p>
        <br />
        <br />
      <p>As per the notes of search, I / We do not find any document registered in respect of the aforesaid {search.search_for || "-"}  which adversely affect the title of the aforesaid {search.search_for || "-"}.
        <span>          
          {owners.map((owner: any, idx: number) => (
            <span key={idx}>{" "}{owner.name},</span>
          ))}</span>.
          Hence,
          {owners.map((owner: any, idx: number) => (
            <span key={idx}>{" "}{owner.name},</span>
          ))} has CLEAR, VALID, MARKETABLE  and FREE from all registered adverse encumbrances, title over the above said property and is/are competent to create the mortgage, subject to finance facility availed by
        {owners.map((owner: any, idx: number) => (
          <span key={idx}>{" "}{owner.name},</span>
        ))}
      </p> 

    <br/>
    <br/>
    <p>
        In my/our opinion, mortgage may be extended/renew and additional facility may be granted to the owners of the aforesaid {search.search_for || "-"} property, subject to terms and conditions of {user?.companyname}
        <br/>
        <br/>
        I / We have returned the copies of the title deeds and other documents handed over to me/us by you.

        <br/>
        <br/>

        Yours Truly,
    </p>

    <br />
    <br />
    <br />
    <br />
      <p>
        Authorized Signatory
        <br />
        Name:
        <br />
        Date:
      </p>

      <br/>
      <br/>
      <br/>
      {/* {owners.length > 0 && (
        <section>
          <h2>Owners</h2>
            <div key={idx}>
              <p>Name: {owner.name || "-"}</p>
              <p>Status: {owner.status || "-"}</p>
              <p>Address: {owner.address || "-"}</p>
            </div>
        </section>
      )} */}
      <span>
        <b>Precaution to be taken by branch:</b>
      </span>

      {/* <section>
        <h2>Search Details</h2>
        <p>Search For: {search.search_for || "-"}</p>
        <p>Fee Paid: {search.fee_paid || "-"}</p>
        <p>Fee Amount: ₹{search.fee_amount || "-"}</p>
        <p>Receipt No: {search.receipt_no || "-"}</p>
        <p>Search SRO: {search.search_SRO || "-"}</p>
        <p>Search SRO: {search.search_SRO_from || "-"}</p>
      </section>

      <section>
        <h2>Property</h2>
        <p>Address: {property.address || "-"}</p>
        <p>North: {property.north || "-"}</p>
        <p>South: {property.south || "-"}</p>
        <p>East: {property.east || "-"}</p>
        <p>West: {property.west || "-"}</p>
      </section>

      <section>
        <h2>Title Clear</h2>
        <p>Title Clear: {titleClear.is_title_clear || "-"}</p>
        <p>Municipal Jurisdiction: {titleClear.municipal_jurisdiction || "-"}</p>
        <p>LSR Date: {titleClear.title_clear_details?.date_of_LSR || "-"}</p>
        <p>Advocate Firm: {titleClear.title_clear_details?.advocate_firm_name || "-"}</p>
        <p>Advocate Firm: {titleClear.title_clear_details?.advocate_firm_name || "-"}</p>
      </section> */}

      {bankPrecautions.length > 0 && (
        <section>
          {/* <h2>Bank Precautions</h2> */}
          <ul className="list-disc pl-5">
            {bankPrecautions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { useLeadContext } from "../context/LeadContext";
import { supabase } from "../supabase";

interface Users{
  companyname: string,
  companyzone: string,
  companybranch: string
}

export default function InterimCertificate() {
  const { lead } = useLeadContext();
  const [legal, setLegal] = useState<any>(null);
  const [user, setUser] = useState<Users | null>(null)
  const [loading, setLoading] = useState(true);
  const CurrentYear = new Date().getFullYear();
  const PrevYear = CurrentYear - 1;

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
    <div className="w-full min-h-screen p-6 space-y-6">
        <h4 className="mx-auto w-fit text-[32px] font-['Times_New_Roman',Times,serif]"><b>Certificate</b></h4>
        <h6 className="w-fit mx-auto text-[16px] font-['Times_New_Roman',Times,serif]"><b>ENTRY SERIAL NO:XXXX / REGISTER NO {PrevYear}-{CurrentYear} OF YEAR</b></h6>
        <div>
          <p>company name: {user?.companyname || null}</p>
          <p>company branch: {user?.companybranch || null}</p>
          <p>company zone: {user?.companyzone || null}</p>
        </div>
      {owners.length > 0 && (
        <section>
          <h2>Owners</h2>
          {owners.map((owner: any, idx: number) => (
            <div key={idx}>
              <p>Name: {owner.name || "-"}</p>
              <p>Status: {owner.status || "-"}</p>
              <p>Address: {owner.address || "-"}</p>
            </div>
          ))}
        </section>
      )}

      <section>
        <h2>Search Details</h2>
        <p>Search For: {search.search_for || "-"}</p>
        <p>Fee Paid: {search.fee_paid || "-"}</p>
        <p>Fee Amount: ₹{search.fee_amount || "-"}</p>
        <p>Receipt No: {search.receipt_no || "-"}</p>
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
      </section>

      {bankPrecautions.length > 0 && (
        <section>
          <h2>Bank Precautions</h2>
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

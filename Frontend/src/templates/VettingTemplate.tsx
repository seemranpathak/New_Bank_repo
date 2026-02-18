import { useLeadContext } from "../context/LeadContext";
import { ToWords } from "to-words";
export default function VettingTemplate() {
  const {lead} = useLeadContext();
  const toWords = new ToWords({
    localeCode: "en-IN", // For Indian format (lakh/crore)
    // converterOptions: {
    //   currency: true,
    //   ignoreDecimal: false,
    //   ignoreZeroCurrency: false,
    // },
  });
  const loanAmtInWords = toWords.convert(lead?.loanamount ?? 0);
  const CurrentDate = new Date().toLocaleDateString();
  const capitalize = (text: string): string => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
      <main className="font-['Times_New_Roman',Times,serif] min-h-screen mx-5 py-10 space-y-10">
        <section className="text-center flex flex-col">
            <h1 className="text-4xl font-bold">PROFICIENT LAW JUNCTION</h1>
            <h2 className="text-xl font-semibold">ADVOCATES & LEGAL CONSULTANTS</h2>
              <span><i>Office No: 4, Bhatt/Kadam Building, Old Nagardas Road, Behind Bhatia Medical,</i></span>
              <span><i>Andheri - (East), Mumbai-400 069.Office : 022-28347177,</i></span>
              <span><i>Mobile : 9869507557,8291244249</i></span>
              <span><i>Email :plawjunction@gmail.com</i></span>
        </section>
        <div className="border-b-2 border-black mt-3"/>
        <section className="flex ">
          <div className="w-1/2 mt-10 h-full">
            <p className="font-semibold">To,</p>
          <div className="w-[30%]  bg-green-300">
              <p>ADDRESS</p>
            </div>
          </div>
          <div className="w-1/2 text-end">
            <span>Date: {CurrentDate}</span>
          </div>
        </section>
        <section className="mt-20 underline">
          <p className="font-bold">Reference:PREE VETTING OF LOAN DOCUMENTS PERTAINING TO {lead?.loantype} OF</p>
          <p className="font-semibold">**Name of the Applicant**</p>
        </section>
        <section className="space-y-10 mt-10">
          <p>Dear Sir,</p>
          <div>
            <p className="font-semibold ">Vetting of the Original Loan Documents of {lead?.loantype} of</p>
            <p className="underline font-semibold">**Name of the Applicant**</p>
          </div>
          <div>
            <p className="font-semibold ">Borrower/Applicant</p>
            <p className="underline font-semibold">**Name of the Applicant**</p>
          </div>
          <div>
            <p className="font-semibold ">Co-Borrower/Co-Applicant</p>
            <p className="underline font-semibold">**Name of the Co-Applicant**</p>
          </div>
          <div>
            <p className="font-semibold ">Name of Guarantor</p>
            <p className="underline font-semibold">**Name of the Guarantor**</p>
          </div>
          <div>
            <p className="font-semibold ">Facilities Sanctioned</p>
            <p className="underline font-semibold">{lead?.loantype}</p>
          </div>
          <div>
            <p className="font-semibold ">Sanction Limit</p>
            <p className="">Rs.{lead?.loanamount ?? 0}/-{"( Rupees"} {loanAmtInWords} only{")"}</p>
          </div>
        </section>
        <section className="space-y-20 ">
          <div>
            <p className="font-semibold underline">Primary Security/Mortgaged Property/Proposed Property:</p>
          </div>
          <div>
            <p className="font-semibold underline">Sanction Letter:</p>
          <p>The Bank has sanctioned credit facility in the form of {lead?.loantype} of Rs.{lead?.loanamount}/-{"( Rupees"} {loanAmtInWords} only{")"} on ** Some Date **. The said credit facility was duly accepted,
            acknowledged, and signed by the Borrower – Mortgager as aforesaid. With reference to the above
            Loan Account, this is to certify that I personally verified following loan documents in respect of
            the above sanctioned loan/credit facility.</p>
          </div>
        </section>
        <section>
          <p className="font-semibold underline">LOAN DOCUMENTS IN RESPECT OF {capitalize(lead?.loantype ?? "UNDEFINED")}</p>
        </section>
        <section>
          <p className="font-semibold underline">TITLE DOCUMENTS  </p>
        </section>
        <section>
          <p className="font-semibold underline">Points to be Considered by Branch.</p>
        </section>
    </main>
  )
}

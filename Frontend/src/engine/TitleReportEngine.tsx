import { useLeadContext } from "../context/LeadContext"
export default function TitleReportEngine() {
    const { lead } = useLeadContext();
    const currentYear = new Date().getFullYear();
    const prevYear = currentYear - 1;
  return (
    <main className="max-w-full min-h-screen bg-gray-50 m-10">
        <section className="border-b shadow-lg h-[15%] space-x-10 flex items-center fixed top-0 left-0 w-full card-theme/95 z-10 px-3">
            <h1 className="text-xl font-bold">View/Edit Report</h1>
            <div className="flex space-x-2">
                <label htmlFor="report-name">Report Name: 
                    <input type="text" className="w-[130px] py-2 ml-2 border border-gray-400 rounded"/>
                </label>
            </div>
            <div className="space-x-3">
                <button className="px-4 py-1 rounded text-white bg-green-400 border border-green-500 hover:bg-transparent hover:text-theme">Save</button>
                  <button
                      onClick={() => window.open(`/special-report-on-title/:${lead?.leadid}`)}
                    className="px-4 py-1 rounded text-white bg-blue-500 border border-blue-600 hover:bg-transparent hover:text-theme">Print</button>
            </div>
        </section>
        <section className="w-full  space-y-5 flex flex-col mt-40">
              <h2 className="text-lg font-bold">SPECIAL REPORT ON TITLE</h2>
              <p>Ref.: {lead?.leadid} / Year {prevYear}-{currentYear}</p>
              <label htmlFor="date">
                Date:
                <input id="date" type="date" className=" border border-gray-400 rounded px-10 py-3 ml-3"/>
              </label>
              <div>
              <textarea className="border border-gray-700 p-3 w-[70%] min-h-[130px]">

              </textarea>

              </div>
        </section>
        <section className="space-y-10 max-w-full">
            <h2 className="text-lg font-bold text-theme mt-10">A. PARTICULARS</h2>
                <div className="flex max-w-full">
                    <div className="w-[5%] text-center">1.</div>
                    <div className="w-[40%]">
                    Name of the Borrower(s) with current address:
                    </div>
                    <div className="w-[50%]">
                        <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px]">
                            
                        </textarea>
                    </div>
                </div>
                <div className="flex">
                    <div className="w-[5%] text-center">2.</div>
                    <div className="w-[40%]">
                      Name of the person offering Mortgage with percentage/ constitution and address:
                    </div>
                    <div className="w-[50%]">
                        <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px]">

                        </textarea>
                    </div>
                </div>
                <div className="flex">
                    <div className="w-[5%] text-center">3.</div>
                    <div className="w-[40%]">
                      Details of the property to be mortgaged
                    </div>
                    <div className="w-[50%]">
                        <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px]">

                        </textarea>
                    </div>
                </div>
                <div className="flex">
                    <div className="w-[5%] text-center"></div>
                    <div className="w-[40%]">
                      Owner As per title deed -
                    </div>
                    <div className="w-[50%]">
                        <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px]">

                        </textarea>
                    </div>
                </div>
                <div className="flex">
                    <div className="w-[5%] text-center"></div>
                    <div className="w-[40%]">
                      Owner As per present position -
                    </div>
                    <div className="w-[50%]">
                        <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px]">

                        </textarea>
                    </div>
                </div>
        </section>
        <section className="my-10 space-y-10">
            <h3 className="text-lg font-bold">B.INVESTIGATION</h3>
            <div className="flex ">
                <div className="w-[5%] text-center">1.</div>
                <div className="w-[40%]">
                Details of the title deeds/documents (including Link Deeds/Parent Deeds) to be deposited for creation of the mortgage (with full particulars regarding nature of document, date of execution and details of registration):
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">2.</div>
                <div className="w-[40%]">
                    Whether certified copies have been obtained from the Registrar's office:
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">3.</div>
                <div className="w-[40%]">
                    Whether the documents in hand are compared with the certified copies and whether the documents given raise any doubt or suspicion?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">4.</div>
                <div className="w-[40%]">
                    Whether the registration particulars number & date and page particulars as given in the title deed shown to the counsel tally with the particulars as stated in the records of the registrar's office?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">5.</div>
                <div className="w-[40%]">
                    Whether the registration particulars number & date and page particulars as given in the title deed shown to the counsel tally with the particulars as stated in the certified copy as obtained from the registrar's office?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">6.</div>
                <div className="w-[40%]">
                    Whether the photographs of parties as affixed in conveyance deed/title deed tally with the photographs seen in the certified copy as obtained from the registrar's office?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">7.</div>
                <div className="w-[40%]">
                    Whether contents of the as given the title deed tally verbatim with the contents as stated in the certified copy as obtained from the registrar's office? If not, variations be specified. What is its effect?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">8.</div>
                <div className="w-[40%]">
                    Whether the property has been mutated in the name of the person offering the mortgage?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">9.</div>
                <div className="w-[40%]">
                    Whether equitable mortgage can be created at the place where the branch disbursing the loan is situated?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">10.</div>
                <div className="w-[40%]">
                    Whether there is any bar under any local law for creation of the mortgage of the property to be mortgage? (In some States, there are legal restrictions on creation of the mortgage of agricultural property for non-agricultural purposes) 
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">11.</div>
                <div className="w-[40%]">
                    Whether there are any restrictions regarding sale of the property to be mortgaged? (In some States, there are restrictions for sale of property to residents outside the State)
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">12.</div>
                <div className="w-[40%]">
                    Whether all the approvals, clearance / sanctions required for creation of the mortgage have been obtained? If not obtained, what are such sanctions, approvals and clearances yet to be obtained.
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">13.</div>
                <div className="w-[40%]">
                    Whether the property is ancestral / or under join ownership or the minor is having interest in the property? If so, its effect thereof.
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">14.</div>
                <div className="w-[40%]">
                    Whether the property to be mortgaged has been acquired under Land Acquisiation Act 1894?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">15.</div>
                <div className="w-[40%]">
                    Whether Urban Land Ceiling Act is applicable in the State where the property is located?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">16.</div>
                <div className="w-[40%]">
                    In case of leasehold property, whether permission / NOC from the lessor is required for creation of mortgage? whether permission of the lessor / NOC is obtained?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">17.</div>
                <div className="w-[40%]">
                    What is the rate of sharing of unearned income with lessor, in the event of sale of the property?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">18.</div>
                <div className="w-[40%]">
                    Whether copy of title deed favouring lessor (other than Govt.) is made available to examine the validity of the lease?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">19.</div>
                <div className="w-[40%]">
                    Whether terms & conditions given in the lease deed have been complied with? If any condition is violated, effect thereof.
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">20.</div>
                <div className="w-[40%]">
                    Whether any permission of Income Tax Authorities / Assessing Officer is required under the provisions of Income Tax Act for creation of mortgage or any certificate is to be submitted to the Bank to show that no dues are outstanding to the Income Tax Department?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">21.</div>
                <div className="w-[40%]">
                    In respect of agriculture land, whether land is declared surplus or under consolidation of holdings?
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">22.</div>
                <div className="w-[40%]">
                      Whether cerfified copies of Revenue Records has been obtained and examined to confirm that no dues are outstanding toward the mortgagor?
                      (Copies of revenue record be submitted to the Bank while submitting the Certificate of Title Investigation)
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
            <div className="flex">
                <div className="w-[5%] text-center">23.</div>
                <div className="w-[40%]">
                    Whether that properties which are mortgaged/proposed to be mortgaged are SARFAESI compliant
                </div>
                <div className="w-[50%]">
                    <textarea name="" id="" className="border border-gray-500 rounded w-full min-h-[130px] ml-5"></textarea>
                </div>
            </div>
        </section>
    </main>
  )
}

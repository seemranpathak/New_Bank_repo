import { useState } from "react";

export default function SearchDetails() {
  const [rows, setRows] = useState<any[]>([]);
  const [showCertifiedCopyDetails, setShowCertifiedCopyDetails] = useState(false);
  const [showPreviousOwnerDetail, setShowPreviousOwnerDetail] = useState(false);
  const [showTitleClearDetails, setShowTitleClearDetails] = useState(false);
  const [showSocietyDetails, setShowSocietyDetails] = useState(false);
  const [showShareCertificateDetails, setShowShareCertificateDetails] = useState(false);
  const [showOCDetails, setShowOCDetails] = useState(false);

  const addRow = () => {
    setRows([...rows, {}]);
  };
  
  const deleteRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full min-h-[100vh] text-[15px] text-gray-700">
      <div className="border-x border-b min-h-full  w-full">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addRow}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Row
          </button>
        </div>

        <p className="m-2 h-[10%]">Searches: </p>

        <div className="border  m-2">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="py-2 border-r px-2">#</th>
                <th className="py-2 border-r">Search Type</th>
                <th className="py-2 border-r">Plot No.</th>
                <th className="py-2 border-r">Name of Village</th>
                <th className="py-2 border-r">Taluka</th>
                <th className="py-2 border-r">District</th>
                <th className="py-2 border-r w-[10%]">Fees</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {rows.map((_, index) => (
                <tr key={index} className="border-b">
                  <td className="text-center w-[5%] py-2 border-r ">
                    {index + 1}.
                  </td>

                  <td className="text-center w-[10%] py-2 border-r p-2">
                    <select className="border py-1">
                      <option value="">Select Search Type</option>
                      <option value="Plot No.">Plot No.</option>
                      <option value="Old CTS No.">Old CTS No.</option>
                      <option value="New CTS No.">New CTS No.</option>
                      <option value="CS No.">CS No.</option>
                      <option value="Khata No.">Khata No.</option>
                      <option value="PUI No.">PUI No.</option>
                      <option value="Survey No.">Survey No.</option>
                      <option value="GAT No.">GAT No.</option>
                      <option value="Final Plot No.">Final Plot No.</option>
                      <option value="Other">Other</option>
                    </select>
                  </td>

                  <td className="text-center w-[10%] border-r p-2">
                    <input type="text" className="border w-[120px] p-1" />
                  </td>

                  <td className="text-center w-[10%] border-r p-2">
                    <input type="text" className="border w-[150px] p-1" />
                  </td>

                  <td className="text-center w-[10%] border-r p-2">
                    <input type="text" className="border w-[150px] p-1" />
                  </td>

                  <td className="text-center w-[10%] border-r p-2">
                    <input type="text" className="border w-[150px] p-1" />
                  </td>

                  <td className="text-center w-[10%] border-r p-2">
                    <input type="text" className="border w-[120px] p-1" />
                  </td>

                  <td className="text-center w-[5%]">
                    <button
                      onClick={() => deleteRow(index)}
                      className="bg-red-500 hover:bg-red-600 text-white rounded-[100%] px-2 "
                    >
                      x
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 flex justify-between">
        <div className=" h-[50%] w-[49%]">
          <div className="border ">
            <div className="w-[100%] flex border-b items-center">
              <div className="w-[50%] h-full p-4">
                <label className="" htmlFor="search-carried">Search to be carried out for:</label>
              </div>
              <div className="w-[50%] p-2 border-l">
              <select className="w-[100%] p-2 border" name="search-carried" id="search-carried">
                <option value="Land">Land</option>
                <option value="Land & Structure">Land & Structure</option>
                <option value="Shop">Shop</option>
                <option value="Commercial Office">Commercial Office</option>
                <option value="Industrial Gala">Industrial Gala</option>
                <option value="Flat">Flat</option>
                <option value="Residential Flat">Residential Flat</option>
                <option value="Mhada/Cidco Alloted Flat">Mhada/Cidco Alloted Flat</option>
                <option value="Duplex">Duplex</option>
                <option value="Pent House">Pent House</option>
                <option value="Bungalow">Bungalow</option>
                <option value="Other">Other</option>
              </select>
              </div>
            </div>
            <div className="w-[100%] flex border-b">
              <div className="w-[50%] h-full  p-4">
                <label className="" htmlFor="search-period">Search to be carried out for the period:</label>
              </div>
              <div className="w-[50%] p-2 space-y-3 border-l">
                <select className="w-[100%] p-2 border" name="search-period" id="search-period">
                  <option value="">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                  <option value="11">11</option>
                  <option value="12">12</option>
                  <option value="13">13</option>
                  <option value="14">14</option>
                  <option value="15">15</option>
                  <option value="16">16</option>
                  <option value="17">17</option>
                  <option value="18">18</option>
                  <option value="19">19</option>
                  <option value="20">20</option>
                  <option value="21">21</option>
                  <option value="22">22</option>
                  <option value="23">23</option>
                  <option value="24">24</option>
                  <option value="25">25</option>
                  <option value="26">26</option>
                  <option value="27">27</option>
                  <option value="28">28</option>
                  <option value="29">29</option>
                  <option value="30">30</option>
                </select>
                  <div className="space-y-2">
                    <h6>Year(s):</h6>
                    <div>
                      <label htmlFor="from">From:</label>
                      <input className="w-full border p-2" type="text" />
                    </div>
                    <div>
                      <label htmlFor="to">To:</label>
                      <input className="w-full border p-2" type="text" />
                    </div>
                  </div>
                <div>
                </div>
              </div>
            </div>
            <div className="w-[100%] flex border-b">
              <div className="w-[50%] h-full  p-4">
                <label className="" htmlFor="search-carried">Search to be carried out in SRO:</label>
              </div>
              <div className="w-[50%] p-2 space-y-3 border-l">
                <select className="w-[100%] p-1 border" name="search-carried" id="search-carried">
                  <option value="">---</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Andheri">Andheri</option>
                  <option value="Borivali">Borivali</option>
                  <option value="Kurla">Kurla</option>
                  <option value="Vasai">Vasai</option>
                  <option value="Palghar">Palghar</option>
                  <option value="Thane">Thane</option>
                  <option value="Kalyan">Kalyan</option>
                  <option value="Ulhasnagar">Ulhasnagar</option>
                  <option value="Bhiwandi">Bhiwandi</option>
                  <option value="Vada">Vada</option>
                  <option value="Panvel">Panvel</option>
                  <option value="Other">Other</option>
                </select>
                <div className="space-y-2">
                  <div>
                    <label htmlFor="from2">From:</label>
                    <input className="w-full border p-1" type="text" />
                  </div>
                  <div>
                    <label htmlFor="to2">To:</label>
                    <input className="w-full border p-1" type="text" />
                  </div>
                  <div>
                    <label htmlFor="other">If other specify:</label>
                    <input className="w-full border p-1" type="text" />
                  </div>
                </div>
                <div>
                </div>
              </div>
            </div>
            <div className="w-[100%] flex border-b">
              <div className="w-[50%] h-full  p-4">
                <label className="" htmlFor="search-period">Search Fee Paid:</label>
              </div>
              <div className="w-[50%] p-2 space-y-3 border-l">
                <select className="w-[100%] p-1 border" name="search-period" id="search-period">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                </select>
                <div className="space-y-2">
                  <div>
                    <label htmlFor="payment-details"></label>
                    <input className="w-full border p-1" type="text" placeholder="if Yes, enter details"/>
                  </div>
                </div>
                <div>
                </div>
              </div>
            </div>
            <div className="w-[100%] flex ">
              <div className="w-[50%] h-full  p-4">
                <label className="" htmlFor="search-period">Search Carried Out By:</label>
              </div>
              <div className="w-[50%] p-2 space-y-3 border-l">
                <div className="space-y-2">
                  <div>
                    <label htmlFor="clerk-name"> Clerk Name:</label>
                    <input className="w-full border p-1" type="text"/>
                  </div>
                  <div>
                    <label htmlFor="on-date"> On Date:</label>
                    <input className="w-full border p-1" type="text"/>
                  </div>
                  <div>
                    <label htmlFor="receipt-no"> Receipt#:</label>
                    <input className="w-full border p-1" type="text"/>
                  </div>
                </div>
                <div>
                </div>
              </div>
            </div>
          </div>
          <div></div>
          <div></div>
        </div>
        <div className=" w-[49%]  ">
          <div className=" h-full flex flex-col flex-wrap ">
            <div className="border min-h-[41%]">
              <div className="w-[100%] flex border-b items-center">
                <div className="w-[50%] p-4">
                  <label className="" htmlFor="true-copy">Certified True Copy Required?:</label>
                </div>
                <div className="w-[50%] p-2 border-l">
                  <select
                    className="w-[100%] p-2 border"
                    name="true-copy"
                    id="true-copy"
                    onChange={(e) => {
                      if (e.target.value === "yes") setShowCertifiedCopyDetails(true);
                      else setShowCertifiedCopyDetails(false);
                    }}
                  >
                    <option value="">---</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                    <option value="NA">NA</option>
                  </select>
              </div>
                </div>
                  {showCertifiedCopyDetails && 
                    <div className="">
                      <div className="flex border-b">
                        <div className="w-[50%] p-4">
                          <label className="" htmlFor="true-copy">Certified True Copy Applied?:</label>
                        </div>
                        <div className="w-[50%] p-2 border-l">
                          <select className="w-[100%] p-2 border" name="true-copy" id="true-copy">
                            <option value="">---</option>
                            <option onClick={()=>{setShowCertifiedCopyDetails(true)}} value="yes">Yes</option>
                            <option value="no">No</option>
                            <option value="NA">NA</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex border-b">
                        <div className="w-[50%] p-4">
                          <label className="" htmlFor="true-copy">Certified Received?:</label>
                        </div>
                        <div className="w-[50%] p-2 border-l">
                          <select className="w-[100%] p-2 border" name="true-copy" id="true-copy">
                            <option value="">---</option>
                            <option onClick={()=>{setShowCertifiedCopyDetails(true)}} value="yes">Yes</option>
                            <option value="no">No</option>
                            <option value="NA">NA</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex border-b">
                        <div className="w-[50%] p-4">
                          <label className="" htmlFor="true-copy">Date of Application:</label>
                        </div>
                        <div className="w-[50%] p-2 border-l">
                          <input className="border p-1 w-full" type="text" />
                        </div>
                      </div>
                      <div className="flex border-b">
                        <div className="w-[50%] p-4">
                          <label className="" htmlFor="true-copy">Name of Applicant:</label>
                        </div>
                        <div className="w-[50%] p-2 border-l">
                          <input className="border p-1 w-full" type="text" />
                        </div>
                      </div>
                    </div>
                  }
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="purchased-from">Property Purchased from:</label>
                </div>
                <div className="w-[50%] p-2 border-l">
                  <select
                  onChange={()=>{
                    
                    setShowPreviousOwnerDetail(true);
                  }}
                  className="w-[100%] p-2 border" name="purchased-from" id="purchased-from">
                      <option value="">---</option>
                      <option value="Builder">Builder</option>
                      <option value="Resale">Resale</option>
                      <option value="Mhada Alloted">Mhada Alloted</option>
                      <option value="CIDCO Alloted">CIDCO Alloted</option>
                      <option value="Farmer">Farmer</option>
                      <option value="Other">Other</option>
                  </select>
                <div>
                  </div>
                </div>
              </div>
                  {showPreviousOwnerDetail && (
                    <div className="flex border-b">
                      <div className="w-[50%] p-4">
                        <label className="" htmlFor="true-copy">Name of Present Owner:</label>
                      </div>
                      <div className="w-[50%] p-2 border-l">
                        <input className="border p-1 w-full" type="text" />
                      </div>
                    </div>
                  )}
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="flat-title">Is Title Clear of :</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select
                   onChange = {(e)=>{
                    const value = e.target.value;

                    if (value === "yes") {setShowTitleClearDetails(true)}
                    else setShowTitleClearDetails(false);
                   }}
                   className="w-[100%] p-1 border" name="flat-title" id="flat-title">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                  </select>
                  <div>
                  </div>
                </div>
              </div>
              {showTitleClearDetails && (
                <div>
                  <div className="flex border-b">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="true-copy">Name of Advocate Firm:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <input className="border p-1 w-full" type="text" />
                    </div>
                  </div>
                  <div className="flex border-b">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="true-copy">Date of LSR:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <input className="border p-1 w-full" type="text" />
                    </div>
                  </div>
                </div>
              )}
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="search-period">Status of Property:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select className="w-[100%] p-1 border" name="property-status" id="property-status">
                    <option value="">---</option>
                    <option value="Under Construction">Under Construction</option>
                    <option value="Ready Possession">Ready Possession</option>
                  </select>
                </div>
              </div>

              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="jurisdication">Property Located in Municipal Jurisdiction:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <div className="">
                    <div>
                      <input className="w-full border p-1" type="text" placeholder="Enter Municipal Authority Name"/>
                    </div>
                  </div>
                  <div>
                  </div>
                </div>
              </div>
              <div className="w-[100%] flex ">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="society-formed">Is society formed?:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select
                   onChange = {(e)=>{
                    const value = e.target.value;
                    if (value === "yes"){ setShowSocietyDetails(true)}
                    else setShowSocietyDetails(false);
                   }}
                   className="w-[100%] p-1 border" name="society-formed" id="society-formed">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                  </select>
                </div>
              </div>
            {showSocietyDetails && (
              <div>
                <div className="flex border-y">
                  <div className="w-[50%] p-4">
                    <label className="" htmlFor="society-name">Name of Society:</label>
                  </div>
                  <div className="w-[50%] p-2 border-l">
                    <input className="border p-1 w-full" type="text" />
                  </div>
                </div>
                <div className="flex border-b">
                  <div className="w-[50%] p-4">
                    <label className="" htmlFor="society-registeration">Date of Society Registeration:</label>
                  </div>
                  <div className="w-[50%] p-2 border-l">
                    <input className="border p-1 w-full" type="text" />
                  </div>
                </div>
              </div>
            )}
            </div>
            <div className="border  h-[42%]">
              <div className="w-[100%] flex border-b items-center">
                <div className="w-[50%] p-4 border-r">
                  <label className="" htmlFor="shared-certificate">Is Shared Certificate issued to members?:</label>
                </div>
                <div className="w-[50%] p-2 ">
                  <select
                   onChange = {(e)=>{
                    const value = e.target.value;

                    if (value === "yes") {setShowShareCertificateDetails(true)}
                    else setShowShareCertificateDetails(false);
                   }}
                   className="w-[100%] p-2 border" name="shared-certificate" id="shared-certificate">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                  </select>
                </div>
              </div>
              {showShareCertificateDetails && (
                <div>
                  <div className="flex border-y">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="share-certificate">Share Certificate No.:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <input className="border p-1 w-full" type="text" />
                    </div>
                  </div>
                  <div className="flex border-y">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="share-certificate-date">Share Certificate Date of Issue:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <input className="border p-1 w-full" type="text" />
                    </div>
                  </div>
                  <div className="flex border-y">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="destinctive-no">Destinctive No.:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <div>
                        <label htmlFor="from">From:</label>
                        <input className="border p-1 w-full" type="text" />
                      </div>
                      <div>
                        <label htmlFor="to">To:</label>
                        <input className="border p-1 w-full" type="text" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="oc-recieved">OC Recieved:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select
                   onChange={(e) => {
                    const value = e.target.value;
                    if (value === "yes") {setShowOCDetails(true)}
                    else setShowOCDetails(false);
                   }}
                  className="w-[100%] p-2 border" name="oc-recieved" id="oc-recieved">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                  </select>
                </div>
              </div>
              {showOCDetails && (
                <div>
                  <div className="flex border-b">
                    <div className="w-[50%] p-4">
                      <label className="" htmlFor="share-certificate-date">Date of Receipt:</label>
                    </div>
                    <div className="w-[50%] p-2 border-l">
                      <input className="border p-1 w-full" type="text" />
                    </div>
                  </div>
                </div>
              )}
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="confirming-party">Confirming Party:</label>
                </div>
                <div className="w-[50%] p-2 border-l">
                  <select className="w-[100%] p-1 border" name="confirming-party" id="confirming-party">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="NA">NA</option>
                  </select>
                  <div>
                  </div>
                </div>
              </div>
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="missing-docs">Is Any Chain Documents Missing:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select className="w-[100%] p-1 border" name="missing-docs" id="missing-docs">
                    <option value="">---</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
              <div className="w-[100%] flex border-b">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="owner-death">Is There Any Death of Owner:</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select className="w-[100%] p-1 border" name="owner-death" id="owner-death">
                    <option value="">---</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>

              <div className="w-[100%] flex ">
                <div className="w-[50%] h-full  p-4">
                  <label className="" htmlFor="specific-document">Is There Any Specific Document(s):</label>
                </div>
                <div className="w-[50%] p-2  border-l">
                  <select className="w-[100%] p-1 border" name="specific-document" id="specific-document">
                  <option value="">---</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center w-full mt-10">
        <button className="bg-green-500 px-5 py-2 text-white rounded hover:bg-green-600">Save</button>
      </div>

    </div>
  );
}

type ColateralImmovableAssetsFields =
  | "complete_address"
  | "CERSAI_search_details"
  | "intimation_details_notice";

type ColateralMovableAssetsFields =
  | "nature"
  | "transport_department_charge";

export interface ColateralImmovableAssets {
  complete_address: string;
  CERSAI_search_details: string;
  intimation_details_notice: string;
}

export interface ColateralMovableAssets {
  nature: string;
  transport_department_charge: string;
}
interface ColateralSecurityProps {
  colateralImmovableData: ColateralImmovableAssets[];
  setColateralImmovableData: (rows: ColateralImmovableAssets[]) => void;
  colateralMovableData: ColateralMovableAssets[];
  setColateralMovableData: (rows: ColateralMovableAssets[]) => void;
}

export default function ColateralSecurity({ colateralImmovableData, setColateralImmovableData, colateralMovableData, setColateralMovableData }: ColateralSecurityProps) {
  // -------------------- ADD ROW --------------------
  const addImmovable = () =>
    setColateralImmovableData([
      ...colateralImmovableData,
      {
        complete_address: "",
        CERSAI_search_details: "",
        intimation_details_notice: "",
      },
    ]);

  const deleteImmovable = (index: number) =>
    setColateralImmovableData(colateralImmovableData.filter((_, i) => i !== index));

  const addMovable = () =>
    setColateralMovableData([
      ...colateralMovableData,
      {
        nature: "",
        transport_department_charge: "",
      },
    ]);

  const deleteMovable = (index: number) =>
    setColateralMovableData(colateralMovableData.filter((_, i) => i !== index));

  // -------------------- UPDATE ROW --------------------
  const updateImmovableRow = (
    index: number,
    field: ColateralImmovableAssetsFields,
    value: string
  ) => {
    const updated = [...colateralImmovableData];
    updated[index][field] = value;
    setColateralImmovableData(updated);
  };

  const updateMovableRow = (
    index: number,
    field: ColateralMovableAssetsFields,
    value: string
  ) => {
    const updated = [...colateralMovableData];
    updated[index][field] = value;
    setColateralMovableData(updated);
  };

  return (
    <div className="flex flex-col justify-between w-full h-full min-h-[70vh]">

      {/* IMMOVABLE ASSETS */}
      <div className="max-w-[100%] border-x border-b h-[45%]">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addImmovable}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Immovable Assets
          </button>
        </div>

        <p className="m-2 h-[10%]">Immovable Assets: </p>
        <div className="m-2 border">

          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[30%]">Complete Address</div>
            <div className="border-r py-2 w-[30%]">CERSAI search Details</div>
            <div className="border-r py-2 w-[30%]">Notice of Intimation Details</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {colateralImmovableData.map((row, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              {/* complete_address */}
              <div className="border-r p-2 w-[30%]">
                <input
                  type="text"
                  className="border p-1 w-full"
                  value={row.complete_address}
                  onChange={(e) =>
                    updateImmovableRow(index, "complete_address", e.target.value)
                  }
                />
              </div>

              {/* CERSAI */}
              <div className="border-r p-2 w-[30%]">
                <select
                  className="border py-1 w-full"
                  value={row.CERSAI_search_details}
                  onChange={(e) =>
                    updateImmovableRow(
                      index,
                      "CERSAI_search_details",
                      e.target.value
                    )
                  }
                >
                  <option value="">---</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="N/A">N/A</option>
                </select>
              </div>

              {/* Notice of Intimation */}
              <div className="border-r p-2 w-[30%]">
                <select
                  className="border py-1 w-full"
                  value={row.intimation_details_notice}
                  onChange={(e) =>
                    updateImmovableRow(
                      index,
                      "intimation_details_notice",
                      e.target.value
                    )
                  }
                >
                  <option value="">---</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="N/A">N/A</option>
                </select>
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteImmovable(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center h-[50px]">
          <button className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white">
            Save
          </button>
        </div>
      </div>

      <div className="h-[10%] w-full">
        <div className="border-b border-gray-300 w-[50%] mx-auto" />
      </div>

      {/* MOVABLE ASSETS */}
      <div className="max-w-[100%] border-x border-y h-[45%]">
        <div className="border-b h-[15%] flex items-center">
          <button
            onClick={addMovable}
            className="bg-indigo-600 text-white px-3 py-1 rounded m-2"
          >
            + Add Movable Assets
          </button>
        </div>

        <p className="m-2 h-[7%]">Movable Assets: </p>
        <div className="m-2 border">

          {/* HEADER */}
          <div className="flex border-b bg-gray-100 text-center font-medium">
            <div className="border-r py-2 w-[5%]">#</div>
            <div className="border-r py-2 w-[45%]">Nature of Movable Asset</div>
            <div className="border-r py-2 w-[45%]">Charge Created in Transport Department</div>
            <div className="py-2 w-[5%]">X</div>
          </div>

          {/* BODY */}
          {colateralMovableData.map((row, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              {/* nature */}
              <div className="border-r p-2 w-[45%]">
                <select
                  className="border py-1 w-full"
                  value={row.nature}
                  onChange={(e) =>
                    updateMovableRow(index, "nature", e.target.value)
                  }
                >
                  <option value="">---</option>
                  <option value="Commercial Vehicle">Commercial Vehicle</option>
                  <option value="Personal Vehicle">Personal Vehicle</option>
                  <option value="Other Movable Asset">Other Movable Asset</option>
                </select>
              </div>

              {/* charge */}
              <div className="border-r p-2 w-[45%]">
                <input
                  type="text"
                  className="border p-1 w-full"
                  value={row.transport_department_charge}
                  onChange={(e) =>
                    updateMovableRow(
                      index,
                      "transport_department_charge",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="p-2 w-[5%] flex justify-center">
                <button
                  onClick={() => deleteMovable(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-2"
                >
                  x
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center h-[50px]">
          <button className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

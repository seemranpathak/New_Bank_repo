type ImmovableAssetsFields =
  | "complete_address"
  | "CERSAI_search_details"
  | "intimation_details_notice";

type MovableAssetsFields =
  | "nature"
  | "transport_department_charge";

interface ImmovableAssets {
  complete_address: string;
  CERSAI_search_details: string;
  intimation_details_notice: string;
}

interface MovableAssets {
  nature: string;
  transport_department_charge: string;
}

export interface PrimeSecurityState {
  immovable_assets: ImmovableAssets;
  movable_assets: MovableAssets;
}

interface PrimeSecurityProps {
  data: PrimeSecurityState[];
  setData: (rows: PrimeSecurityState[]) => void;
}

export default function PrimeSecurity({ data, setData }: PrimeSecurityProps) {
  // -------------------- ADD ROW --------------------
  const addImmovable = () =>
    setData([
      ...data,
      {
        immovable_assets: {
          complete_address: "",
          CERSAI_search_details: "",
          intimation_details_notice: "",
        },
        movable_assets: {
          nature: "",
          transport_department_charge: "",
        },
      },
    ]);

  const deleteImmovable = (index: number) =>
    setData(data.filter((_, i) => i !== index));

  const addMovable = () =>
    setData([
      ...data,
      {
        immovable_assets: {
          complete_address: "",
          CERSAI_search_details: "",
          intimation_details_notice: "",
        },
        movable_assets: {
          nature: "",
          transport_department_charge: "",
        },
      },
    ]);

  const deleteMovable = (index: number) =>
    setData(data.filter((_, i) => i !== index));

  // -------------------- UPDATE ROW --------------------
  const updateImmovableRow = (
    index: number,
    field: ImmovableAssetsFields,
    value: string
  ) => {
    const updated = [...data];
    updated[index].immovable_assets[field] = value;
    setData(updated);
  };

  const updateMovableRow = (
    index: number,
    field: MovableAssetsFields,
    value: string
  ) => {
    const updated = [...data];
    updated[index].movable_assets[field] = value;
    setData(updated);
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
          {data.map((row, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              {/* complete_address */}
              <div className="border-r p-2 w-[30%]">
                <input
                  type="text"
                  className="border p-1 w-full"
                  value={row.immovable_assets.complete_address}
                  onChange={(e) =>
                    updateImmovableRow(index, "complete_address", e.target.value)
                  }
                />
              </div>

              {/* CERSAI */}
              <div className="border-r p-2 w-[30%]">
                <select
                  className="border py-1 w-full"
                  value={row.immovable_assets.CERSAI_search_details}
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
                  value={row.immovable_assets.intimation_details_notice}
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
          {data.map((row, index) => (
            <div key={index} className="flex border-b text-center items-center">
              <div className="border-r py-2 w-[5%]">{index + 1}.</div>

              {/* nature */}
              <div className="border-r p-2 w-[45%]">
                <select
                  className="border py-1 w-full"
                  value={row.movable_assets.nature}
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
                  value={row.movable_assets.transport_department_charge}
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

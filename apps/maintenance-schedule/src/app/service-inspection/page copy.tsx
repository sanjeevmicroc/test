import React from "react";

export default function InspectionPage() {
  const inspectionData = [
    {
      section: "ELECTRICAL",
      items: [
        ["Heating Cable", "Resistance test", "", ""],
        ["Up Down Arrow Keys / Potentiometer", "Function test, connections", "", ""],
        ["Power Switch", "Function test, connections", "", ""],
        ["Digital Display", "Cable connections, cleanliness, moisture, damage", "", ""],
        ["Temperature Control", "Performance test, function as per indication", "", ""],
        ["Display Indicators", "Performance test, function as per indication", "", ""],
        [
          "Wiring Connections",
          "All the connections are tight, spark free, unusual noise, properly dressed and excess heat",
          "",
          "",
        ],
      ],
    },
    {
      section: "MECHANICAL",
      items: [
        [
          "Door",
          "Door handle, catch, hinges, door gasket, interior trays, castors",
          "",
          "",
        ],
        [
          "Cabinet Interior",
          "Sensor, core probe, side rails, air humidity trap, shelving, cleanliness, damage",
          "",
          "",
        ],
        [
          "Temperature Probes",
          "Damage, embrittlement, deteriorating",
          "",
          "",
        ],
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="bg-white border rounded shadow overflow-hidden">

        {/* Header */}
        <div className="bg-blue-600 text-white text-center py-5 text-3xl font-bold">
          Full Service Half Yearly and all Parts Inspection
        </div>

        {/* Meta Information */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-4 text-sm border-b bg-gray-50">
          <div>
            <span className="font-semibold">Item Name:</span>
            <p>ALTOSHAAM TWO DOORS HEATED BANQUET TROLLEY</p>
          </div>
          <div>
            <span className="font-semibold">Serial No:</span>
            <p>1010912-000</p>
          </div>
          <div>
            <span className="font-semibold">Due Date:</span>
            <p>02/10/2024</p>
          </div>
          <div>
            <span className="font-semibold">Model:</span>
            <p>500-2/96</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-cyan-500 text-white">
                <th className="border px-4 py-3 text-left w-[20%]"> </th>
                <th className="border px-4 py-3 text-left w-[45%]">
                  Inspection Method
                </th>
                <th className="border px-4 py-3 text-left w-[15%]">
                  Result
                </th>
                <th className="border px-4 py-3 text-left w-[20%]">
                  Action / Comment
                </th>
              </tr>
            </thead>

            <tbody>
              {inspectionData.map((group, groupIndex) => (
                <React.Fragment key={groupIndex}>
                  <tr className="bg-gray-300">
                    <td
                      colSpan={4}
                      className="px-4 py-1 font-bold text-gray-800"
                    >
                      {group.section}
                    </td>
                  </tr>

                  {group.items.map((item, itemIndex) => (
                    <tr
                      key={itemIndex}
                      className="hover:bg-blue-50 transition"
                    >
                      <td className="border px-4 py-1 font-medium">
                        {item[0]}
                      </td>

                      <td className="border px-4 py-1">
                        {item[1]}
                      </td>

                      <td className="border px-4 py-1 text-gray-400 italic">
                        {item[2] || "Pending"}
                      </td>

                      <td className="border px-4 py-1 text-gray-400 italic">
                        {item[3] || "No Comment"}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
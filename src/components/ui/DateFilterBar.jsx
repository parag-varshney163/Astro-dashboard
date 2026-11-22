import { Calendar, RefreshCw } from "lucide-react";
// import { Calendar, RefreshCw } from "lucide-react";
// import React, { useState } from "react";
// import FilterDropDown from "./FilterDropDown";
// import colors from "../../constants/colors";
// import Button from "./Button";
// export default function DateFilterBar({
//   onFilterChange,
//   onRefresh,
// }) {
//   const [selectedFilter, setSelectedFilter] = useState("Yesterday");
//   const filterOptions = [
//     "Yesterday",
//     "Before Yesterday",
//     "Last 7 Days",
//     "Last 30 Days",
//     "This Month",
//   ];
//   const handleFilterChange = (value) => {
//     setSelectedFilter(value);
//     if (onFilterChange) {
//       onFilterChange(value);
//     }
//   };
//   return (
//     <div
//       style={{
//         width: "100%",
//         padding: "10px 30px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         borderBottom: `1px solid ${colors.cardBorder}`,
//         background: colors.primary,
//       }}
//     >
//       {/* Left Side */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "20px",
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "12px",
//             color: colors.textPrimary,
//             fontSize: "18px",
//             fontWeight: 500,
//           }}
//         >
//           <Calendar size={28} />
//           <span>{selectedFilter}</span>
//         </div>
//         <FilterDropDown
//           width={180}
//           defaultLabel="Yesterday"
//           options={filterOptions}
//           onSelect={handleFilterChange}
//         />
//       </div>
//       {/* Right Side */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: "20px",
//         }}
//       >
//         <span
//           style={{
//             color: colors.textSecondary,
//             fontSize: "14px",
//           }}
//         >
//         </span>
//         <Button
//           variant="secondary"
//           icon={RefreshCw}
//           onClick={onRefresh}
//           style={{
//             borderRadius: "12px",
//             padding: "12px 24px",
//             minWidth: "140px",
//           }}
//         >
//           Refresh
//         </Button>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";

import FilterDropDown from "./FilterDropDown";
import colors from "../../constants/colors";
import Button from "./Button";


export default function DateFilterBar({
  onFilterChange,
  onRefresh,
}) {
  const [selectedFilter, setSelectedFilter] = useState("Yesterday");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filterOptions = [
    "Yesterday",
    "Before Yesterday",
    "Last 7 Days",
    "Custom",
  ];

  const handleFilterChange = (value) => {
    setSelectedFilter(value);

    if (value !== "Custom") {
      const map = {
        Yesterday: "yesterday",
        "Before Yesterday": "daybefore",
        "Last 7 Days": "7days",
      };

      onFilterChange?.({
        range: map[value],
      });
    }
  };

  const applyCustomRange = () => {
    if (!fromDate || !toDate) {
      alert("Please select both From and To dates.");
      return;
    }

    if (new Date(fromDate) > new Date(toDate)) {
      alert("From date cannot be greater than To date.");
      return;
    }

    onFilterChange?.({
      range: "custom",
      from: fromDate,
      to: toDate,
    });
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: colors.primary,
        borderBottom: `1px solid ${colors.cardBorder}`,
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: colors.textPrimary,
            fontWeight: 600,
            fontSize: 17,
          }}
        >
          <Calendar size={22} />
          {selectedFilter}
        </div>

        <FilterDropDown
          width={190}
          defaultLabel="Yesterday"
          options={filterOptions}
          onSelect={handleFilterChange}
        />

        {selectedFilter === "Custom" && (
          <>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{
                background: colors.cardBg,
                color: colors.textPrimary,
                border: `1px solid ${colors.border}`,
                padding: "10px 12px",
                borderRadius: 8,
              }}
            />

            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{
                background: colors.cardBg,
                color: colors.textPrimary,
                border: `1px solid ${colors.border}`,
                padding: "10px 12px",
                borderRadius: 8,
              }}
            />

            <Button
              variant="primary"
              onClick={applyCustomRange}
            >
              Apply
            </Button>
          </>
        )}
      </div>

      <Button
        variant="secondary"
        icon={RefreshCw}
        onClick={onRefresh}
        style={{
          borderRadius: "12px",
          padding: "12px 24px",
        }}
      >
        Refresh
      </Button>
    </div>
  );
}
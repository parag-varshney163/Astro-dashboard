import { TrendingUp, TrendingDown, Minus, } from "lucide-react";
// import { Send, BadgeCheck, Percent, BellDot, TrendingUp, MousePointerClick, CreditCard, } from "lucide-react";
// // import { Send, BadgeCheck, Percent, BellDot, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight, } from "lucide-react";
// // import React from "react";
// // import colors from "../../constants/colors";
// // export default function NotificationStats({ data, loading }) {
// //   if (loading) {
// //     return (
// //       <div
// //         style={{
// //           color: colors.textPrimary,
// //           padding: "20px 0",
// //         }}
// //       >
// //         Loading notification stats...
// //       </div>
// //     );
// //   }
// //   if (!data) return null;
// //   const stats = [
// //     {
// //       title: "Sent",
// //       value: data.sent?.yesterday?.toLocaleString() || "0",
// //       previous: data.sent?.beforeYesterday?.toLocaleString() || "0",
// //       change: data.sent?.change,
// //       icon: Send,
// //     },
// //     {
// //       title: "Delivered",
// //       value: data.delivered?.yesterday?.toLocaleString() || "0",
// //       previous: data.delivered?.beforeYesterday?.toLocaleString() || "0",
// //       change: data.delivered?.change,
// //       icon: BadgeCheck,
// //     },
// //     {
// //       title: "Delivery Rate",
// //       value: `${data.deliveryRate?.yesterday || 0}%`,
// //       previous: `${data.deliveryRate?.beforeYesterday || 0}%`,
// //       change: data.deliveryRate?.change,
// //       icon: Percent,
// //     },
// //     {
// //       title: "Opens",
// //       value: data.opens?.yesterday?.toLocaleString() || "0",
// //       previous: data.opens?.beforeYesterday?.toLocaleString() || "0",
// //       change: data.opens?.change,
// //       icon: BellDot,
// //     },
// //     {
// //       title: "Open Rate",
// //       value: `${data.openRate?.yesterday || 0}%`,
// //       previous: `${data.openRate?.beforeYesterday || 0}%`,
// //       change: data.openRate?.change,
// //       icon: TrendingUp,
// //     },
// //     {
// //       title: "Recharge Conv",
// //       value: `${data.rechargeConv?.yesterday || 0}%`,
// //       previous: `${data.rechargeConv?.beforeYesterday || 0}%`,
// //       change: data.rechargeConv?.change,
// //       icon: CreditCard,
// //     },
// //   ];
// //   return (
// //     <div style={{ marginTop: 20 }}>
// //       {/* Header */}
// //       <div style={{ marginBottom: 20 }}>
// //         <h2
// //           style={{
// //             color: colors.textPrimary,
// //             fontSize: 24,
// //             fontWeight: 700,
// //             margin: 0,
// //             marginBottom: 6,
// //           }}
// //         >
// //           Notification Analytics
// //         </h2>
// //         <p
// //           style={{
// //             color: colors.textSecondary,
// //             fontSize: 14,
// //             margin: 0,
// //           }}
// //         >
// //           Track push notification performance to optimize delivery and
// //           engagement
// //         </p>
// //       </div>
// //       {/* Cards */}
// //       <div
// //         style={{
// //           display: "grid",
// //           gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
// //           gap: 16,
// //         }}
// //       >
// //         {stats.map((item) => {
// //           const Icon = item.icon;
// //           const isPositive = item.change?.direction === "up";
// //           return (
// //             <div
// //               key={item.title}
// //               style={{
// //                 background: "rgba(255,255,255,0.03)",
// //                 border: "1px solid rgba(255,255,255,0.12)",
// //                 borderRadius: 12,
// //                 padding: 14,
// //                 minHeight: 155,
// //                 display: "flex",
// //                 flexDirection: "column",
// //                 justifyContent: "space-between",
// //               }}
// //             >
// //               <div>
// //                 {/* Icon */}
// //                 <div
// //                   style={{
// //                     width: 30,
// //                     height: 30,
// //                     borderRadius: 8,
// //                     display: "flex",
// //                     alignItems: "center",
// //                     justifyContent: "center",
// //                     background: "rgba(228, 200, 77, 0.08)",
// //                     border: "1px solid rgba(228, 200, 77, 0.15)",
// //                     marginBottom: 12,
// //                   }}
// //                 >
// //                   <Icon
// //                     size={18}
// //                     color="#E4C84D"
// //                   />
// //                 </div>
// //                 {/* Title */}
// //                 <div
// //                   style={{
// //                     color: colors.textPrimary,
// //                     fontSize: 14,
// //                     fontWeight: 500,
// //                     marginBottom: 8,
// //                   }}
// //                 >
// //                   {item.title}
// //                 </div>
// //                 {/* Value */}
// //                 <div
// //                   style={{
// //                     color: "#E4C84D",
// //                     fontSize: 32,
// //                     fontWeight: 700,
// //                     lineHeight: 1.1,
// //                     marginBottom: 14,
// //                   }}
// //                 >
// //                   {item.value}
// //                 </div>
// //               </div>
// //               {/* Footer */}
// //               <div
// //                 style={{
// //                   display: "flex",
// //                   alignItems: "center",
// //                   gap: 8,
// //                   flexWrap: "wrap",
// //                 }}
// //               >
// //                 <div
// //                   style={{
// //                     display: "flex",
// //                     alignItems: "center",
// //                     gap: 3,
// //                     padding: "4px 8px",
// //                     borderRadius: 6,
// //                     background:
// //                       item.change?.pct === 0
// //                         ? "rgba(255,255,255,.08)"
// //                         : isPositive
// //                         ? "rgba(34,197,94,.18)"
// //                         : "rgba(239,68,68,.18)",
// //                     border:
// //                       item.change?.pct === 0
// //                         ? "1px solid rgba(255,255,255,.15)"
// //                         : isPositive
// //                         ? "1px solid rgba(34,197,94,.3)"
// //                         : "1px solid rgba(239,68,68,.3)",
// //                     color:
// //                       item.change?.pct === 0
// //                         ? "#fff"
// //                         : isPositive
// //                         ? "#4ADE80"
// //                         : "#F87171",
// //                     fontSize: 12,
// //                     fontWeight: 600,
// //                   }}
// //                 >
// //                   {item.change?.pct !== 0 &&
// //                     (isPositive ? (
// //                       <ArrowUpRight size={12} />
// //                     ) : (
// //                       <ArrowDownRight size={12} />
// //                     ))}
// //                   {item.change?.text || "0%"}
// //                 </div>
// //                 <span
// //                   style={{
// //                     color: colors.textSecondary,
// //                     fontSize: 12,
// //                   }}
// //                 >
// //                   Previous {item.previous}
// //                 </span>
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance";
// import colors from "../../constants/colors";
// import StatsCard from "../ui/StatsCard";
// export default function NotificationStatsData({ filter, refreshKey }) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   // Fetch Notification Stats API
//   useEffect(() => {
//     const fetchNotificationStats = async () => {
//       try {
//         setLoading(true);
//         const res = await axiosInstance.get(
//           "/api/v1/customer/notification/stats",
//           {
//             params: {
//               filter: filter,
//             },
//           }
//         );
//         //console.log("Notification Stats API Response:", res.data);
//         // API response data contains metrics
//         setData(res?.data?.data || null);
//       } catch (error) {
//         console.error("Notification Stats API Error:", error);
//         setData(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchNotificationStats();
//   }, [filter, refreshKey]);
//   // Loading State
//   if (loading) {
//     return (
//       <div style={{ color: colors.textSecondary, padding: "20px 0" }}>
//         Loading notification stats...
//       </div>
//     );
//   }
//   // Empty State
//   if (!data?.metrics) {
//     return (
//       <div style={{ color: colors.textSecondary, padding: "20px 0" }}>
//         Notification statistics unavailable.
//       </div>
//     );
//   }
//   const metrics = data.metrics;
//   const formatNumber = (value, suffix = "") => {
//     if (value === null || value === undefined) {
//       return "N/A";
//     }
//     return `${Number(value).toLocaleString("en-IN", {
//       maximumFractionDigits: 2,
//     })}${suffix}`;
//   };
//   const stats = [
//     { title: "Sent", key: "sent", icon: Send },
//     { title: "Delivered", key: "delivered", icon: BadgeCheck },
//     {
//       title: "Delivery Rate",
//       key: "deliveryRate",
//       icon: Percent,
//       suffix: "%",
//     },
//     { title: "Opens", key: "opens", icon: BellDot },
//     {
//       title: "Open Rate",
//       key: "openRate",
//       icon: TrendingUp,
//       suffix: "%",
//     },
//     // { title: "Clicks", key: "clicks", icon: MousePointerClick },
//     // {
//     //   title: "Click Rate",
//     //   key: "clickRate",
//     //   icon: Percent,
//     //   suffix: "%",
//     // },
//     // {
//     //   title: "Recharge Conv.",
//     //   key: "rechargeConv",
//     //   icon: CreditCard,
//     //   suffix: "%",
//     // },
//   ];
//   return (
//     <div style={{ marginTop: 20 }}>
//       {/* Header */}
//       <div style={{ marginBottom: 20 }}>
//         <h2
//           style={{
//             color: colors.textPrimary,
//             fontSize: 24,
//             fontWeight: 700,
//             margin: 0,
//             marginBottom: 6,
//           }}
//         >
//           Notification Analytics
//         </h2>
//         <p
//           style={{
//             color: colors.textSecondary,
//             fontSize: 14,
//             margin: 0,
//           }}
//         >
//           Track push notification performance to optimize delivery and
//           engagement
//         </p>
//       </div>
//       {/* Stats Cards */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
//           gap: 12,
//         }}
//       >
//         {stats.map((item) => {
//           const metric = metrics[item.key] || {};
//           return (
//             <StatsCard
//               key={item.key}
//               title={item.title}
//               value={formatNumber(metric.yesterday, item.suffix)}
//               previousValue={formatNumber(
//                 metric.beforeYesterday,
//                 item.suffix
//               )}
//               change={{
//                 text: metric.text || "0%",
//                 direction: metric.direction || "flat",
//               }}
//               icon={item.icon}
//               positive={metric.direction === "up"}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState } from "react";
// import { TrendingUp, Minus } from "lucide-react";
// import { motion } from "framer-motion";
// import axiosInstance from "../../api/axiosInstance";
// import colors from "../../constants/colors";
// const NotificationStatsData = ({ filter, refreshKey }) => {
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState([]);
//   const getArrow = (direction) => {
//     if (direction === "up") {
//       return (
//         <TrendingUp
//           size={16}
//           className="text-green-400 inline mr-1"
//         />
//       );
//     }
//     return (
//       <Minus
//         size={16}
//         className="text-gray-400 inline mr-1"
//       />
//     );
//   };
//   useEffect(() => {
//     fetchStats();
//   }, [filter, refreshKey]);
//   const fetchStats = async () => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get(
//         `/api/v1/dashboard/notificatios/summary?filter=${filter}`
//       );
//       const data = res.data.data;
//       const cards = [
//         {
//           title: "Notifications Sent",
//           value: data.metrics.sent.current,
//           previous: data.metrics.sent.previous,
//           change: data.metrics.sent.text,
//           direction: data.metrics.sent.direction,
//         },
//         {
//           title: "Delivered",
//           value: data.metrics.delivered.current,
//           previous: data.metrics.delivered.previous,
//           change: data.metrics.delivered.text,
//           direction: data.metrics.delivered.direction,
//         },
//         {
//           title: "Opened",
//           value: data.metrics.opens.current,
//           previous: data.metrics.opens.previous,
//           change: data.metrics.opens.text,
//           direction: data.metrics.opens.direction,
//         },
//         {
//           title: "Delivery Rate",
//           value: `${data.metrics.deliveryRate.current}%`,
//           description: "Delivered / Sent",
//         },
//         {
//           title: "Open CTR",
//           value: `${data.metrics.openRate.current}%`,
//           description: "Opened / Delivered",
//         },
//         {
//           title: "Clicks",
//           value: data.metrics.clicks.current,
//           previous: data.metrics.clicks.previous,
//           change: data.metrics.clicks.text,
//           direction: data.metrics.clicks.direction,
//         },
//         {
//           title: "Click CTR",
//           value: `${data.metrics.clickRate.current}%`,
//           description: "Clicks / Delivered",
//         },
//         {
//           title: "Notifications",
//           value: data.scheduledCount,
//           description: "Campaign sends in selected period",
//         },
//       ];
//       setStats(cards);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   if (loading) {
//     return (
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="h-52 rounded-2xl animate-pulse"
//             style={{
//               background: colors.cardBg,
//               border: `1px solid ${colors.border}`,
//             }}
//           />
//         ))}
//       </div>
//     );
//   }
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
//       {stats.map((item, index) => (
//         <motion.div
//           key={item.title}
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: index * 0.05 }}
//           className="rounded-2xl p-7"
//           style={{
//             background: colors.cardBg,
//             border: `1px solid ${colors.border}`,
//           }}
//         >
//           <h3
//             className="text-xl font-semibold mb-7"
//             style={{ color: colors.accent }}
//           >
//             {item.title}
//           </h3>
//           <h2 className="text-5xl font-bold text-white">
//             {typeof item.value === "number"
//               ? item.value.toLocaleString()
//               : item.value}
//           </h2>
//           {item.change && (
//             <div className="mt-6 text-green-400 flex items-center font-medium text-lg">
//               {getArrow(item.direction)}
//               {item.change} vs previous
//             </div>
//           )}
//           {item.previous !== undefined && (
//             <div className="mt-3 text-gray-400 text-lg">
//               Previous:{" "}
//               {typeof item.previous === "number"
//                 ? item.previous.toLocaleString()
//                 : item.previous}
//             </div>
//           )}
//           {item.description && (
//             <div className="mt-8 text-gray-400 text-lg">
//               {item.description}
//             </div>
//           )}
//         </motion.div>
//       ))}
//     </div>
//   );
// };
// export default NotificationStatsData;
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import axiosInstance from "../../api/axiosInstance";
import colors from "../../constants/colors";


const NotificationStatsData = ({ filter, refreshKey }) => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);

  const getArrow = (changePct) => {
    if (changePct > 0) {
      return (
        <TrendingUp
          size={16}
          className="text-green-400 inline mr-1"
        />
      );
    }

    if (changePct < 0) {
      return (
        <TrendingDown
          size={16}
          className="text-red-400 inline mr-1"
        />
      );
    }

    return (
      <Minus
        size={16}
        className="text-gray-400 inline mr-1"
      />
    );
  };

  useEffect(() => {
    fetchStats();
  }, [filter, refreshKey]);

  const fetchStats = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get(
        "/api/v1/dashboard/notifications/summary",
        {
          params: filter,
        }
      );

      const data = res.data.data;

      const cards = [
        {
          title: "Notifications Sent",
          value: data.cards.sent.current,
          previous: data.cards.sent.previous,
          changePct: data.cards.sent.changePct,
        },
        {
          title: "Delivered",
          value: data.cards.delivered.current,
          previous: data.cards.delivered.previous,
          changePct: data.cards.delivered.changePct,
        },
        {
          title: "Received",
          value: data.cards.received.current,
          previous: data.cards.received.previous,
          changePct: data.cards.received.changePct,
        },
        {
          title: "Opened",
          value: data.cards.opened.current,
          previous: data.cards.opened.previous,
          changePct: data.cards.opened.changePct,
        },
        {
          title: "Delivery Rate",
          value:
            data.rates.deliveryRate.current == null
              ? "—"
              : `${data.rates.deliveryRate.current}%`,
          previous:
            data.rates.deliveryRate.previous == null
              ? "—"
              : `${data.rates.deliveryRate.previous}%`,
          description: "Delivered / Sent",
        },
        {
          title: "Receipt Rate",
          value:
            data.rates.receiptRate.current == null
              ? "—"
              : `${data.rates.receiptRate.current}%`,
          previous:
            data.rates.receiptRate.previous == null
              ? "—"
              : `${data.rates.receiptRate.previous}%`,
          description: "Received / Delivered",
        },
        {
          title: "Open CTR",
          value:
            data.rates.ctr.current == null
              ? "—"
              : `${data.rates.ctr.current}%`,
          previous:
            data.rates.ctr.previous == null
              ? "—"
              : `${data.rates.ctr.previous}%`,
          description: "Opened / Delivered",
        },
        {
          title: "Notifications",
          value: data.notifications.current,
          previous: data.notifications.previous,
          description: "Campaigns in selected period",
        },
      ];

      setStats(cards);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-52 rounded-2xl animate-pulse"
            style={{
              background: colors.cardBg,
              border: `1px solid ${colors.border}`,
            }}
          />
        ))}
      </div>
    );
  }
    return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="rounded-2xl p-7"
          style={{
            background: colors.cardBg,
            border: `1px solid ${colors.border}`,
          }}
        >
          <h3
            className="text-xl font-semibold mb-7"
            style={{ color: colors.accent }}
          >
            {item.title}
          </h3>

          <h2 className="text-5xl font-bold text-white">
            {typeof item.value === "number"
              ? item.value.toLocaleString()
              : item.value}
          </h2>

          {item.changePct !== undefined && (
            <div
              className={`mt-6 flex items-center font-medium text-lg ${
                item.changePct > 0
                  ? "text-green-400"
                  : item.changePct < 0
                  ? "text-red-400"
                  : "text-gray-400"
              }`}
            >
              {getArrow(item.changePct)}

              {item.changePct == null
                ? "No comparison"
                : `${item.changePct > 0 ? "+" : ""}${
                    item.changePct
                  }% vs previous`}
            </div>
          )}

          {item.previous !== undefined && (
            <div className="mt-3 text-gray-400 text-lg">
              Previous:{" "}
              {typeof item.previous === "number"
                ? item.previous.toLocaleString()
                : item.previous}
            </div>
          )}

          {item.description && (
            <div className="mt-8 text-gray-400 text-lg">
              {item.description}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default NotificationStatsData;
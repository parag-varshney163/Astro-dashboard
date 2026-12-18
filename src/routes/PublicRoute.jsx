import { Navigate } from "react-router-dom";
// import { Navigate } from "react-router-dom";
// import React from "react";
// import ROUTES from "../constants/Routes";
// const PublicRoute = ({ children }) => {
//   const token = localStorage.getItem("token");
//   return token ? <Navigate to={ROUTES.DASHBOARD} replace /> : children;
// };
// export default PublicRoute;
import React from "react";

import ROUTES from "../constants/Routes";


const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  const isValidToken =
    token &&
    token !== "undefined" &&
    token !== "null" &&
    token.trim() !== "";

  // Not logged in: allow access to public pages
  if (!isValidToken) {
    return children;
  }

  // Logged in: redirect to the employee's permitted dashboard
  const admin = JSON.parse(localStorage.getItem("admin") || "{}");
  const roleName = admin?.role;
  const cachedRole = localStorage.getItem("roleName");

  let permissions = {};

  try {
    if (roleName && cachedRole === roleName) {
      permissions = JSON.parse(
        localStorage.getItem("rolePermissions") || "{}"
      );
    }
  } catch (error) {
    console.error("Invalid role permissions:", error);
  }

  const routes = [
    ["customerSupport", ROUTES.CUSTOMER_SUPPORT],
    ["chatBotTemplate", ROUTES.CHATBOT_TEMPLATES],
    ["accountManagement", ROUTES.ACCOUNT_MANAGEMENT],
    ["transactions", ROUTES.TRANSACTIONS],
    ["faqs", ROUTES.FAQS],
    ["festivals", ROUTES.FESTIVALS],
    ["tutorialVideos", ROUTES.TUTORIAL_VIEDOS],
    ["rashifal", ROUTES.RAHIFAL],
    ["notifications", ROUTES.NOTIFICATION],
    ["autoPay", ROUTES.AUTO_PAY],
    ["reels", ROUTES.REELS],
    ["dailySpecial", ROUTES.DAILY_SPECIAL],
    ["reelsCategory", ROUTES.REELS_CATEGORY],
    ["reelsStats", ROUTES.REELS_STATS],
    ["subscriptionOverview", ROUTES.SUBSCRIPTION],
    ["juspay", ROUTES.JUSPAY_MANDATES],
    ["debitFailures", ROUTES.DEBIT_FAILURES],
  ];

  const firstRoute = routes.find(
    ([key]) => permissions?.agamiCustomerDashboard?.[key] === true
  )?.[1];

  if (firstRoute) {
    return <Navigate to={firstRoute} replace />;
  }

  // Permissions are missing or not available
  return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
};

export default PublicRoute;

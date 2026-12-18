import { Navigate } from "react-router-dom";
import React from "react";

import ROUTES from "../constants/Routes";


const findFirstAccessibleRoute = (permissions) => {
  const agami = permissions?.agamiCustomerDashboard || {};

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

  const accessible = routes.find(([key]) => agami[key] === true);

  return accessible ? accessible[1] : ROUTES.UNAUTHORIZED;
};

const AuthRedirect = () => {
  const token = localStorage.getItem("token");

  if (!token || token === "undefined" || token === "null") {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  let permissions = {};

  try {
    permissions = JSON.parse(
      localStorage.getItem("rolePermissions") || "{}"
    );
  } catch {
    permissions = {};
  }

  const destination = findFirstAccessibleRoute(permissions);

  return <Navigate to={destination} replace />;
};

export default AuthRedirect;


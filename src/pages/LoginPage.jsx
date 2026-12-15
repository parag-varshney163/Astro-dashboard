import { LogIn, Mail, Lock, Smartphone, ArrowLeft, ShieldCheck, RefreshCw, CheckCircle2, } from "lucide-react";
//import { LogIn, Mail, Lock, ShieldCheck, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
//import { motion, AnimatePresence } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import { LogIn, Mail, Lock } from "lucide-react";
// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import axiosInstance from "../api/axiosInstance";
// import Button from "../components/ui/Button";
// import ROUTES from "../constants/Routes";
// import colors from "../constants/colors";
// import logo from "../assets/logo.webp";
// /** ---------------------------------------
//  * FIRST ACCESSIBLE ROUTE FINDER
//  * -------------------------------------- */
// // const findFirstAccessibleRoute = (permissions) => {
// //   if (!permissions) return ROUTES.UNAUTHORIZED;
// //   const p = permissions.moderationDashboard || {};
// //   // if (p.report) return ROUTES.DASHBOARD;
// //   // if (p.moderationPanel) return ROUTES.MODERATION_PANEL;
// //   // if (p.activityLog) return ROUTES.ACTIVITY_LOG;
// //   // if (p.qualityReview) return ROUTES.QUALITY_REVIEW;
// //   // if (p.creatorScores) return ROUTES.CREATOR_SCORES;
// //   if (p.customerSupport) {
// //     return ROUTES.CUSTOMER_SUPPORT;
// //   }
// //   // if (p.insightsAndMetrices) return ROUTES.INSIGHTS_METRICES;
// //   // if (p.flagged) return ROUTES.FLAGGED;
// //   if (p.chatbotTemplate) return ROUTES.CHATBOT_TEMPLATES;
// //   return ROUTES.UNAUTHORIZED;
// // };
// const findFirstAccessibleRoute = (permissions) => {
//   if (!permissions) {
//     return ROUTES.UNAUTHORIZED;
//   }
//   // ==============================
//   // AGAMI CUSTOMER DASHBOARD
//   // ==============================
//   const agami = permissions.agamiCustomerDashboard || {};
//   if (agami.customerSupport) {
//     return ROUTES.CUSTOMER_SUPPORT;
//   }
//   if (agami.chatBotTemplate) {
//     return ROUTES.CHATBOT_TEMPLATES;
//   }
//   if (agami.accountManagement) {
//     return ROUTES.ACCOUNT_MANAGEMENT;
//   }
//   if (agami.transactions) {
//     return ROUTES.TRANSACTIONS;
//   }
//   if (agami.faqs) {
//     return ROUTES.FAQS;
//   }
//   if (agami.festivals) {
//     return ROUTES.FESTIVALS;
//   }
//   if (agami.tutorialVideos) {
//     return ROUTES.TUTORIAL_VIEDOS;
//   }
//   if (agami.rashifal) {
//     return ROUTES.RAHIFAL;
//   }
//   if (agami.notifications) {
//     return ROUTES.NOTIFICATION;
//   }
//   // if (agami.dataInsights) {
//   //   return ROUTES.DATA_INSIGHTS;
//   // }
//   if (agami.autoPay) {
//     return ROUTES.AUTO_PAY;
//   }
//   if (agami.reels) {
//     return ROUTES.REELS; // Use your actual Reels route constant
//   }
//   if (agami.dailySpecial) return ROUTES.DAILY_SPECIAL;
//   //if (agami.reels) return ROUTES.REELS;
//   if (agami.reelsCategory) return ROUTES.REELS_CATEGORY;
//   if (agami.reelsStats) return ROUTES.REELS_STATS;
//   // if (agami.experiments) return ROUTES.EXPERIMENTS;
//   // if (agami.experimentsStats) return ROUTES.EX_STATS;
//   // if (agami.requestTracking) return ROUTES.REQUEST_TRACKING;
//   if (agami.subscriptionOverview) return ROUTES.SUBSCRIPTION;
//   if (agami.juspay) return ROUTES.JUSPAY_MANDATES;
//   if (agami.debitFailures) return ROUTES.DEBIT_FAILURES;
//   // No Agami Customer Dashboard permission
//   return ROUTES.UNAUTHORIZED;
// };
// const LoginPage = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   /** ---------------------------------------
//    * LOGIN
//    * -------------------------------------- */
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       // -------------------------------------
//       // 1. Login
//       // -------------------------------------
//       const { data } = await axiosInstance.post(
//         "/api/v1/admin/login",
//         {
//           email,
//           password,
//         }
//       );
//       const token = data?.data?.accessToken;
//       if (!token) {
//         throw new Error("Token missing from response");
//       }
//       const admin = data?.data?.admin;
//       // -------------------------------------
//       // 2. Save authentication details
//       // -------------------------------------
//       localStorage.setItem("token", token);
//       localStorage.setItem(
//         "admin",
//         JSON.stringify(admin)
//       );
//       localStorage.setItem(
//         "roleName",
//         admin?.role || ""
//       );
//       // -------------------------------------
//       // 3. Fetch roles
//       // -------------------------------------
//       const roleRes = await axiosInstance.get(
//         "/api/v1/admin/roles"
//       );
//       const allRoles =
//         roleRes?.data?.data || [];
//       // -------------------------------------
//       // 4. Find current user's role
//       // -------------------------------------
//       const roleName = admin?.role;
//       const userRole = allRoles.find(
//         (role) => role.roleName === roleName
//       );
//       const rolePermissions =
//         userRole?.permissions || {};
//       // -------------------------------------
//       // 5. Save permissions
//       // -------------------------------------
//       localStorage.setItem(
//         "rolePermissions",
//         JSON.stringify(rolePermissions)
//       );
//       // -------------------------------------
//       // 6. Find first accessible route
//       // -------------------------------------
//       const firstRoute =
//         findFirstAccessibleRoute(
//           rolePermissions
//         );
//       // -------------------------------------
//       // 7. Redirect
//       // -------------------------------------
//       navigate(firstRoute, {
//         replace: true,
//       });
//     } catch (err) {
//       console.error("❌ Login error:", err);
//       setError(
//         err?.response?.data?.message ||
//         err?.message ||
//         "Invalid email or password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div
//       className="min-h-screen relative overflow-hidden flex items-center justify-center px-5 py-10"
//       style={{
//         background: colors.pageBg,
//         color: colors.textPrimary,
//       }}
//     >
//       {/* =====================================
//           BACKGROUND GLOWS
//       ====================================== */}
//       {/* Top Glow */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "500px",
//           height: "500px",
//           top: "-280px",
//           left: "50%",
//           transform: "translateX(-50%)",
//           borderRadius: "50%",
//           background: colors.hover,
//           filter: "blur(120px)",
//         }}
//       />
//       {/* Left Glow */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "350px",
//           height: "350px",
//           left: "-220px",
//           top: "25%",
//           borderRadius: "50%",
//           background: colors.hover,
//           filter: "blur(120px)",
//         }}
//       />
//       {/* Right Glow */}
//       <div
//         className="absolute pointer-events-none"
//         style={{
//           width: "350px",
//           height: "350px",
//           right: "-220px",
//           bottom: "15%",
//           borderRadius: "50%",
//           background: colors.hover,
//           filter: "blur(120px)",
//         }}
//       />
//       {/* =====================================
//           LOGIN CARD
//       ====================================== */}
//       <motion.div
//         initial={{
//           opacity: 0,
//           y: 30,
//           scale: 0.97,
//         }}
//         animate={{
//           opacity: 1,
//           y: 0,
//           scale: 1,
//         }}
//         transition={{
//           duration: 0.65,
//           ease: "easeOut",
//         }}
//         className="relative z-10 w-full max-w-[470px]"
//       >
//         {/* Gold Border */}
//         <div
//           className="rounded-[28px] p-[1px]"
//           style={{
//             background: colors.gradientBorder,
//             boxShadow:
//               "0 30px 100px rgba(0,0,0,0.65)",
//           }}
//         >
//           {/* Card */}
//           <div
//             className="rounded-[27px] px-7 py-9 sm:px-10 sm:py-11"
//             style={{
//               background: colors.gradientCard,
//             }}
//           >
//             {/* =================================
//                 LOGO
//             ================================== */}
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 scale: 0.75,
//               }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//               }}
//               transition={{
//                 delay: 0.15,
//                 duration: 0.5,
//               }}
//               className="flex justify-center mb-6"
//             >
//               <div
//                 className="relative w-[125px] h-[125px] rounded-full flex items-center justify-center"
//                 style={{
//                   background: colors.primary,
//                   border: `1px solid ${colors.cardBorder}`,
//                   boxShadow:
//                     "0 0 45px rgba(212,175,55,0.15)",
//                 }}
//               >
//                 {/* Logo Glow */}
//                 <div
//                   className="absolute inset-2 rounded-full pointer-events-none"
//                   style={{
//                     background: colors.hover,
//                     filter: "blur(20px)",
//                   }}
//                 />
//                 <img
//                   src={logo}
//                   alt="Agami Astro"
//                   className="relative z-10 w-[100px] h-[100px] object-contain"
//                 />
//               </div>
//             </motion.div>
//             {/* =================================
//                 BRAND
//             ================================== */}
//             <div className="text-center mb-8">
//               <div
//                 className="text-[12px] font-semibold tracking-[4px] uppercase mb-3"
//                 style={{
//                   color: colors.accentLight,
//                 }}
//               >
//                 Welcome Back
//               </div>
//               <h1
//                 className="text-[38px] sm:text-[42px] font-bold tracking-[-1.5px]"
//                 style={{
//                   lineHeight: 1.1,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: colors.textPrimary,
//                   }}
//                 >
//                   Agami
//                 </span>
//                 <span
//                   style={{
//                     color: colors.accent,
//                   }}
//                 >
//                   Astro
//                 </span>
//               </h1>
//               <p
//                 className="mt-3 text-[14px]"
//                 style={{
//                   color: colors.textSecondary,
//                 }}
//               >
//                 Sign in to continue to your dashboard
//               </p>
//             </div>
//             {/* =================================
//                 FORM
//             ================================== */}
//             <form onSubmit={handleLogin}>
//               {/* EMAIL */}
//               <div className="mb-5">
//                 <label
//                   className="block mb-2 text-[13px] font-medium"
//                   style={{
//                     color: colors.textSecondary,
//                   }}
//                 >
//                   Email
//                 </label>
//                 <div className="relative">
//                   <Mail
//                     size={18}
//                     className="absolute left-4 top-1/2 -translate-y-1/2"
//                     style={{
//                       color: colors.textMuted,
//                     }}
//                   />
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => {
//                       setEmail(e.target.value);
//                       setError("");
//                     }}
//                     placeholder="Enter your email"
//                     autoComplete="email"
//                     required
//                     className="w-full rounded-xl py-3.5 pl-11 pr-4 outline-none transition-all duration-200"
//                     style={{
//                       background: colors.inputBg,
//                       color: colors.textPrimary,
//                       border: `1px solid ${colors.inputBorder}`,
//                     }}
//                     onFocus={(e) => {
//                       e.currentTarget.style.borderColor =
//                         colors.inputFocus;
//                       e.currentTarget.style.boxShadow =
//                         `0 0 0 3px ${colors.hover}`;
//                     }}
//                     onBlur={(e) => {
//                       e.currentTarget.style.borderColor =
//                         colors.inputBorder;
//                       e.currentTarget.style.boxShadow =
//                         "none";
//                     }}
//                   />
//                 </div>
//               </div>
//               {/* PASSWORD */}
//               <div className="mb-3">
//                 <label
//                   className="block mb-2 text-[13px] font-medium"
//                   style={{
//                     color: colors.textSecondary,
//                   }}
//                 >
//                   Password
//                 </label>
//                 <div className="relative">
//                   <Lock
//                     size={18}
//                     className="absolute left-4 top-1/2 -translate-y-1/2"
//                     style={{
//                       color: colors.textMuted,
//                     }}
//                   />
//                   <input
//                     type="password"
//                     value={password}
//                     onChange={(e) => {
//                       setPassword(e.target.value);
//                       setError("");
//                     }}
//                     placeholder="Enter your password"
//                     autoComplete="current-password"
//                     required
//                     className="w-full rounded-xl py-3.5 pl-11 pr-4 outline-none transition-all duration-200"
//                     style={{
//                       background: colors.inputBg,
//                       color: colors.textPrimary,
//                       border: `1px solid ${colors.inputBorder}`,
//                     }}
//                     onFocus={(e) => {
//                       e.currentTarget.style.borderColor =
//                         colors.inputFocus;
//                       e.currentTarget.style.boxShadow =
//                         `0 0 0 3px ${colors.hover}`;
//                     }}
//                     onBlur={(e) => {
//                       e.currentTarget.style.borderColor =
//                         colors.inputBorder;
//                       e.currentTarget.style.boxShadow =
//                         "none";
//                     }}
//                   />
//                 </div>
//               </div>
//               {/* FORGOT PASSWORD */}
//               <div className="flex justify-end mb-6">
//                 <Link
//                   to={ROUTES.RESET_PASSWORD}
//                   className="text-[13px] transition-opacity hover:opacity-75"
//                   style={{
//                     color: colors.accentLight,
//                   }}
//                 >
//                   Forgot Password?
//                 </Link>
//               </div>
//               {/* ERROR */}
//               {error && (
//                 <motion.div
//                   initial={{
//                     opacity: 0,
//                     y: -5,
//                   }}
//                   animate={{
//                     opacity: 1,
//                     y: 0,
//                   }}
//                   className="mb-5 rounded-xl px-4 py-3 text-[13px]"
//                   style={{
//                     background: `${colors.danger}12`,
//                     border: `1px solid ${colors.danger}40`,
//                     color: colors.danger,
//                   }}
//                 >
//                   {error}
//                 </motion.div>
//               )}
//               {/* =================================
//                   LOGIN BUTTON
//               ================================== */}
//               <Button
//                 variant="primary"
//                 size="lg"
//                 fullWidth
//                 type="submit"
//                 disabled={loading}
//                 icon={loading ? undefined : LogIn}
//                 motionEffect={!loading}
//               >
//                 {loading ? "Logging in..." : "Log In"}
//               </Button>
//             </form>
//             {/* =================================
//                 SECURITY TEXT
//             ================================== */}
//             <div
//               className="mt-7 pt-5 text-center"
//               style={{
//                 borderTop: `1px solid ${colors.inputBorder}`,
//               }}
//             >
//               <p
//                 className="text-[11px]"
//                 style={{
//                   color: colors.textMuted,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: colors.accent,
//                   }}
//                 >
//                   🔒
//                 </span>{" "}
//                 Secure access • Private conversations
//               </p>
//             </div>
//           </div>
//         </div>
//         {/* =====================================
//             FOOTER
//         ====================================== */}
//         <motion.div
//           initial={{
//             opacity: 0,
//           }}
//           animate={{
//             opacity: 1,
//           }}
//           transition={{
//             delay: 0.8,
//           }}
//           className="text-center mt-5"
//         >
//           <p
//             className="text-[11px]"
//             style={{
//               color: colors.textMuted,
//             }}
//           >
//             © {new Date().getFullYear()} ChatSpark. All
//             rights reserved.
//           </p>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };
// export default LoginPage;
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";

import axiosInstance from "../api/axiosInstance";
import Button from "../components/ui/Button";
import ROUTES from "../constants/Routes";
import colors from "../constants/colors";
import logo from "../assets/logo.webp";


// =====================================================
// FIRST ACCESSIBLE ROUTE FINDER
// =====================================================

const findFirstAccessibleRoute = (permissions) => {

  if (!permissions) {
    return ROUTES.UNAUTHORIZED;
  }

  const agami = permissions.agamiCustomerDashboard || {};

  if (agami.customerSupport) {
    return ROUTES.CUSTOMER_SUPPORT;
  }

  if (agami.chatBotTemplate) {
    return ROUTES.CHATBOT_TEMPLATES;
  }

  if (agami.accountManagement) {
    return ROUTES.ACCOUNT_MANAGEMENT;
  }

  if (agami.transactions) {
    return ROUTES.TRANSACTIONS;
  }

  if (agami.faqs) {
    return ROUTES.FAQS;
  }

  if (agami.festivals) {
    return ROUTES.FESTIVALS;
  }

  if (agami.tutorialVideos) {
    return ROUTES.TUTORIAL_VIEDOS;
  }

  if (agami.rashifal) {
    return ROUTES.RAHIFAL;
  }

  if (agami.notifications) {
    return ROUTES.NOTIFICATION;
  }

  if (agami.autoPay) {
    return ROUTES.AUTO_PAY;
  }

  if (agami.reels) {
    return ROUTES.REELS;
  }

  if (agami.dailySpecial) {
    return ROUTES.DAILY_SPECIAL;
  }

  if (agami.reelsCategory) {
    return ROUTES.REELS_CATEGORY;
  }

  if (agami.reelsStats) {
    return ROUTES.REELS_STATS;
  }

  if (agami.subscriptionOverview) {
    return ROUTES.SUBSCRIPTION;
  }

  if (agami.juspay) {
    return ROUTES.JUSPAY_MANDATES;
  }

  if (agami.debitFailures) {
    return ROUTES.DEBIT_FAILURES;
  }

  return ROUTES.UNAUTHORIZED;
};


// =====================================================
// LOGIN PAGE
// =====================================================

const LoginPage = () => {

  const navigate = useNavigate();


  // =================================================
  // STATES
  // =================================================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");

  const [otpStep, setOtpStep] = useState(false);

  const [maskedPhone, setMaskedPhone] = useState("");

  const [expiresIn, setExpiresIn] = useState(300);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);

  const [otpLoading, setOtpLoading] = useState(false);


  // =================================================
  // COMMON ERROR HANDLER
  // =================================================

  const getApiError = (err, fallback) => {

    return (
      err?.response?.data?.message ||
      err?.data?.message ||
      err?.message ||
      fallback
    );

  };


  // =================================================
  // LOGIN API - SEND OTP
  // =================================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {

      const { data } = await axiosInstance.post(
        "/api/v1/admin/login/copy",
        {
          email: email.trim(),
          password,
        }
      );

      const responseData = data?.data;

      // ---------------------------------------------
      // CHECK OTP REQUIREMENT
      // ---------------------------------------------

      if (responseData?.requiresOtp) {

        setMaskedPhone(
          responseData?.phoneNumber || ""
        );

        setExpiresIn(
          responseData?.expiresIn || 300
        );

        setOtp("");

        setOtpStep(true);

        setSuccess(
          data?.message ||
          "OTP sent to your registered mobile number."
        );

        return;
      }

      throw new Error(
        "OTP verification is required, but the server did not return OTP details."
      );

    } catch (err) {

      console.error("Login error:", err);

      setError(
        getApiError(
          err,
          "Unable to send OTP. Please check your credentials."
        )
      );

    } finally {

      setLoading(false);

    }

  };


  // =================================================
  // VERIFY OTP API
  // =================================================

  const handleVerifyOtp = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {

      setError("Please enter a valid 6-digit OTP.");

      return;
    }

    setOtpLoading(true);

    try {

      // ---------------------------------------------
      // VERIFY LOGIN OTP
      // ---------------------------------------------

      const { data } = await axiosInstance.post(
        "/api/v1/admin/verify-login-otp/copy",
        {
          email: email.trim(),
          otp,
        }
      );

      const authData = data?.data;

      // ---------------------------------------------
      // GET TOKEN AND ADMIN
      // ---------------------------------------------

      const token = authData?.accessToken;

      const admin = authData?.admin;

      if (!token) {
        throw new Error(
          "Access token missing from verification response."
        );
      }

      // ---------------------------------------------
      // SAVE AUTHENTICATION DETAILS
      // ---------------------------------------------

      localStorage.setItem("token", token);

      localStorage.setItem(
        "admin",
        JSON.stringify(admin || {})
      );

      localStorage.setItem(
        "roleName",
        admin?.role || ""
      );

      // ---------------------------------------------
      // FETCH ROLES
      // ---------------------------------------------

      const roleRes = await axiosInstance.get(
        "/api/v1/admin/roles"
      );

      const allRoles =
        roleRes?.data?.data || [];

      // ---------------------------------------------
      // FIND CURRENT USER ROLE
      // ---------------------------------------------

      const roleName = admin?.role;

      const userRole = allRoles.find(
        (role) => role.roleName === roleName
      );

      const rolePermissions =
        userRole?.permissions || {};

      // ---------------------------------------------
      // SAVE PERMISSIONS
      // ---------------------------------------------

      localStorage.setItem(
        "rolePermissions",
        JSON.stringify(rolePermissions)
      );

      // ---------------------------------------------
      // FIND FIRST ACCESSIBLE ROUTE
      // ---------------------------------------------

      const firstRoute =
        findFirstAccessibleRoute(rolePermissions);

      // ---------------------------------------------
      // SUCCESS
      // ---------------------------------------------

      setSuccess("Login successful!");

      // ---------------------------------------------
      // REDIRECT
      // ---------------------------------------------

      navigate(firstRoute, {
        replace: true,
      });

    } catch (err) {

      console.error("OTP verification error:", err);

      // Avoid leaving partial authentication data
      localStorage.removeItem("token");
      localStorage.removeItem("admin");
      localStorage.removeItem("roleName");
      localStorage.removeItem("rolePermissions");

      setError(
        getApiError(
          err,
          "Invalid OTP. Please try again."
        )
      );

    } finally {

      setOtpLoading(false);

    }

  };


  // =================================================
  // OTP INPUT HANDLER
  // =================================================

  const handleOtpChange = (e) => {

    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setOtp(value);

    setError("");

  };


  // =================================================
  // BACK TO LOGIN
  // =================================================

  const handleBackToLogin = () => {

    setOtpStep(false);

    setOtp("");

    setMaskedPhone("");

    setError("");

    setSuccess("");

  };


  // =================================================
  // MASKED PHONE DISPLAY
  // =================================================

  const getDisplayPhone = () => {

    if (!maskedPhone) {
      return "your registered mobile number";
    }

    return maskedPhone.startsWith("+")
      ? maskedPhone
      : `+${maskedPhone}`;

  };


  // =================================================
  // UI
  // =================================================

  return (

    <div
      className="min-h-screen relative overflow-hidden flex items-center justify-center px-5 py-10"
      style={{
        background: colors.pageBg,
        color: colors.textPrimary,
      }}
    >

      {/* =========================================
          BACKGROUND GLOWS
      ========================================== */}

      <div
        className="absolute pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          top: "-280px",
          left: "50%",
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background: colors.hover,
          filter: "blur(120px)",
        }}
      />

      <div
        className="absolute pointer-events-none"
        style={{
          width: "350px",
          height: "350px",
          left: "-220px",
          top: "25%",
          borderRadius: "50%",
          background: colors.hover,
          filter: "blur(120px)",
        }}
      />

      <div
        className="absolute pointer-events-none"
        style={{
          width: "350px",
          height: "350px",
          right: "-220px",
          bottom: "15%",
          borderRadius: "50%",
          background: colors.hover,
          filter: "blur(120px)",
        }}
      />


      {/* =========================================
          LOGIN CARD
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.65,
          ease: "easeOut",
        }}
        className="relative z-10 w-full max-w-[470px]"
      >

        {/* GRADIENT BORDER */}

        <div
          className="rounded-[28px] p-[1px]"
          style={{
            background: colors.gradientBorder,
            boxShadow: "0 30px 100px rgba(0,0,0,0.65)",
          }}
        >

          {/* MAIN CARD */}

          <div
            className="rounded-[27px] px-7 py-9 sm:px-10 sm:py-11"
            style={{
              background: colors.gradientCard,
            }}
          >


            {/* =====================================
                LOGO
            ====================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.75,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.15,
                duration: 0.5,
              }}
              className="flex justify-center mb-6"
            >

              <div
                className="relative w-[125px] h-[125px] rounded-full flex items-center justify-center"
                style={{
                  background: colors.primary,
                  border: `1px solid ${colors.cardBorder}`,
                  boxShadow: "0 0 45px rgba(98,88,213,0.20)",
                }}
              >

                <div
                  className="absolute inset-2 rounded-full pointer-events-none"
                  style={{
                    background: colors.hover,
                    filter: "blur(20px)",
                  }}
                />

                <img
                  src={logo}
                  alt="Agami Astro"
                  className="relative z-10 w-[100px] h-[100px] object-contain"
                />

              </div>

            </motion.div>


            {/* =====================================
                BRAND
            ====================================== */}

            <div className="text-center mb-8">

              <div
                className="text-[12px] font-semibold tracking-[4px] uppercase mb-3"
                style={{
                  color: colors.accentLight,
                }}
              >
                Welcome Back
              </div>

              <h1
                className="text-[38px] sm:text-[42px] font-bold tracking-[-1.5px]"
                style={{
                  lineHeight: 1.1,
                }}
              >

                <span style={{ color: colors.textPrimary }}>
                  Agami
                </span>

                <span style={{ color: colors.accent }}>
                  Astro
                </span>

              </h1>

              <p
                className="mt-3 text-[14px]"
                style={{
                  color: colors.textSecondary,
                }}
              >

                {otpStep
                  ? "Secure OTP verification"
                  : "Sign in to continue to your dashboard"}

              </p>

            </div>


            {/* =====================================
                LOGIN / OTP FORM
            ====================================== */}

            <AnimatePresence mode="wait">

              {!otpStep ? (

                // =================================
                // LOGIN FORM
                // =================================

                <motion.form
                  key="login"
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: 20,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  onSubmit={handleLogin}
                >

                  {/* EMAIL */}

                  <div className="mb-5">

                    <label
                      className="block mb-2 text-[13px] font-medium"
                      style={{
                        color: colors.textSecondary,
                      }}
                    >
                      Email
                    </label>

                    <div className="relative">

                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2"
                        style={{
                          color: colors.textMuted,
                        }}
                      />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter your email"
                        autoComplete="username"
                        required
                        className="w-full rounded-xl py-3.5 pl-11 pr-4 outline-none transition-all duration-200"
                        style={{
                          background: colors.inputBg,
                          color: colors.textPrimary,
                          border: `1px solid ${colors.inputBorder}`,
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor =
                            colors.inputFocus;

                          e.currentTarget.style.boxShadow =
                            `0 0 0 3px ${colors.hover}`;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor =
                            colors.inputBorder;

                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />

                    </div>

                  </div>


                  {/* PASSWORD */}

                  <div className="mb-3">

                    <label
                      className="block mb-2 text-[13px] font-medium"
                      style={{
                        color: colors.textSecondary,
                      }}
                    >
                      Password
                    </label>

                    <div className="relative">

                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2"
                        style={{
                          color: colors.textMuted,
                        }}
                      />

                      <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        className="w-full rounded-xl py-3.5 pl-11 pr-4 outline-none transition-all duration-200"
                        style={{
                          background: colors.inputBg,
                          color: colors.textPrimary,
                          border: `1px solid ${colors.inputBorder}`,
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor =
                            colors.inputFocus;

                          e.currentTarget.style.boxShadow =
                            `0 0 0 3px ${colors.hover}`;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor =
                            colors.inputBorder;

                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />

                    </div>

                  </div>


                  {/* FORGOT PASSWORD */}

                  <div className="flex justify-end mb-6">

                    <Link
                      to={ROUTES.RESET_PASSWORD}
                      className="text-[13px] transition-opacity hover:opacity-75"
                      style={{
                        color: colors.accentLight,
                      }}
                    >
                      Forgot Password?
                    </Link>

                  </div>


                  {/* ERROR */}

                  {error && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -5,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="mb-5 rounded-xl px-4 py-3 text-[13px]"
                      style={{
                        background: `${colors.danger}12`,
                        border: `1px solid ${colors.danger}40`,
                        color: colors.danger,
                      }}
                    >
                      {error}
                    </motion.div>

                  )}


                  {/* LOGIN BUTTON */}

                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    type="submit"
                    disabled={loading}
                    icon={loading ? undefined : LogIn}
                    motionEffect={!loading}
                  >

                    {loading
                      ? "Sending OTP..."
                      : "Continue"}

                  </Button>

                </motion.form>

              ) : (

                // =================================
                // OTP VERIFICATION FORM
                // =================================

                <motion.form
                  key="otp"
                  initial={{
                    opacity: 0,
                    x: 20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: -20,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  onSubmit={handleVerifyOtp}
                >

                  {/* BACK BUTTON */}

                  <button
                    type="button"
                    onClick={handleBackToLogin}
                    className="flex items-center gap-2 text-sm mb-7 transition-opacity hover:opacity-75"
                    style={{
                      color: colors.textSecondary,
                    }}
                  >

                    <ArrowLeft size={17} />

                    Back to Login

                  </button>


                  {/* PHONE ICON */}

                  <div className="flex justify-center mb-5">

                    <div
                      className="w-[75px] h-[75px] rounded-2xl flex items-center justify-center"
                      style={{
                        background: colors.hover,
                        border: `1px solid ${colors.cardBorder}`,
                      }}
                    >

                      <Smartphone
                        size={34}
                        style={{
                          color: colors.accentLight,
                        }}
                      />

                    </div>

                  </div>


                  {/* OTP HEADING */}

                  <div className="text-center mb-7">

                    <h2 className="text-2xl font-bold mb-3">
                      Verify Your Mobile
                    </h2>

                    <p
                      className="text-sm leading-6"
                      style={{
                        color: colors.textSecondary,
                      }}
                    >
                      We've sent a verification code to your registered mobile number.
                    </p>

                    <div
                      className="mt-3 text-lg font-bold tracking-wider"
                      style={{
                        color: colors.accentLight,
                      }}
                    >

                      {getDisplayPhone()}

                    </div>

                  </div>


                  {/* OTP INPUT */}

                  <div className="mb-5">

                    <label
                      className="block mb-3 text-[13px] font-medium text-center"
                      style={{
                        color: colors.textSecondary,
                      }}
                    >
                      Enter 6-Digit Verification Code
                    </label>

                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={otp}
                      onChange={handleOtpChange}
                      placeholder="000000"
                      required
                      autoFocus
                      className="w-full rounded-xl py-4 px-4 text-center text-2xl font-bold tracking-[14px] outline-none transition-all duration-200"
                      style={{
                        background: colors.inputBg,
                        color: colors.textPrimary,
                        border: `1px solid ${colors.inputBorder}`,
                        letterSpacing: "12px",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor =
                          colors.inputFocus;

                        e.currentTarget.style.boxShadow =
                          `0 0 0 3px ${colors.hover}`;
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor =
                          colors.inputBorder;

                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />

                    <p
                      className="text-xs mt-3 text-center"
                      style={{
                        color: colors.textMuted,
                      }}
                    >
                      OTP is valid for {Math.floor(expiresIn / 60)} minutes
                      {expiresIn % 60 > 0
                        ? ` ${expiresIn % 60} seconds`
                        : ""}.
                    </p>

                  </div>


                  {/* SUCCESS MESSAGE */}

                  {success && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -5,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="mb-4 rounded-xl px-4 py-3 text-[13px] flex items-start gap-2"
                      style={{
                        background: `${colors.success}12`,
                        border: `1px solid ${colors.success}40`,
                        color: colors.success,
                      }}
                    >

                      <CheckCircle2
                        size={16}
                        className="shrink-0 mt-0.5"
                      />

                      {success}

                    </motion.div>

                  )}


                  {/* ERROR MESSAGE */}

                  {error && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -5,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="mb-5 rounded-xl px-4 py-3 text-[13px]"
                      style={{
                        background: `${colors.danger}12`,
                        border: `1px solid ${colors.danger}40`,
                        color: colors.danger,
                      }}
                    >

                      {error}

                    </motion.div>

                  )}


                  {/* VERIFY BUTTON */}

                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    type="submit"
                    disabled={
                      otpLoading ||
                      otp.length !== 6
                    }
                    icon={
                      otpLoading
                        ? undefined
                        : ShieldCheck
                    }
                    motionEffect={!otpLoading}
                  >

                    {otpLoading
                      ? "Verifying OTP..."
                      : "Verify & Login"}

                  </Button>


                  {/* RESEND INFORMATION */}

                  <div
                    className="text-center mt-5 text-xs"
                    style={{
                      color: colors.textMuted,
                    }}
                  >

                    Didn't receive the OTP?

                    <p className="mt-2">
                      Please go back and try logging in again.
                    </p>

                  </div>

                </motion.form>

              )}

            </AnimatePresence>


            {/* =====================================
                SECURITY FOOTER
            ====================================== */}

            <div
              className="mt-7 pt-5 text-center"
              style={{
                borderTop: `1px solid ${colors.inputBorder}`,
              }}
            >

              <p
                className="text-[11px]"
                style={{
                  color: colors.textMuted,
                }}
              >

                <span style={{ color: colors.accent }}>
                  🔒
                </span>

                {" "}
                Secure access • Private conversations

              </p>

            </div>

          </div>

        </div>


        {/* =========================================
            COPYRIGHT
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.8,
          }}
          className="text-center mt-5"
        >

          <p
            className="text-[11px]"
            style={{
              color: colors.textMuted,
            }}
          >
            © {new Date().getFullYear()} ChatSpark. All rights reserved.
          </p>

        </motion.div>

      </motion.div>

    </div>

  );

};

export default LoginPage;


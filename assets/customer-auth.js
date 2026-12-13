import { auth } from "./firebase.js";
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

/* Customer ka login alag rakha gaya hai, taaki owner ka login na toote */
const capp = getApps().some(a => a.name === "customer")
  ? getApp("customer")
  : initializeApp(auth.app.options, "customer");

export const cauth = getAuth(capp);
export const cdb = getFirestore(capp);

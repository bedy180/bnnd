import "server-only";

import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function getAdminApp() {
  const current = getApps().find((app) => app.name === "bnnd-admin");
  if (current) return current;

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const credential = serviceAccountJson
    ? cert(JSON.parse(serviceAccountJson))
    : applicationDefault();

  return initializeApp({ credential, projectId: "bnnd-bnnd" }, "bnnd-admin");
}

export function getAdminFirestore() {
  return getFirestore(getAdminApp());
}

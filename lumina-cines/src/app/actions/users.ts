"use server";

import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";

export async function saveUserProfile({
  uid,
  name,
  email,
}: {
  uid: string;
  name: string;
  email: string;
}) {
  await adminDb
    .collection("users")
    .doc(uid)
    .set(
      {
        name,
        email,
        createdAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
}

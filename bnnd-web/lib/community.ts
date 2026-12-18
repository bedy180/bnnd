import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

/** Firestore documents contain text metadata and optional external URLs only. */
export type CommunityItem = {
  id: string;
  kind: "initiative" | "event";
  title: string;
  description?: string;
  category?: string;
  place?: string;
  people?: string;
  status?: string;
  day?: string;
  month?: string;
  time?: string;
  externalUrl?: string;
  imageUrl?: string;
};

export async function getPublishedCommunityItems(): Promise<CommunityItem[]> {
  const itemsQuery = query(
    collection(db, "communityContent"),
    where("published", "==", true),
    limit(12),
  );
  const snapshot = await getDocs(itemsQuery);
  return snapshot.docs.flatMap((document) => {
    const data = document.data();
    if (
      (data.kind !== "initiative" && data.kind !== "event") ||
      typeof data.title !== "string"
    ) return [];
    return [{
      id: document.id,
      kind: data.kind,
      title: data.title,
      description: typeof data.description === "string" ? data.description : undefined,
      category: typeof data.category === "string" ? data.category : undefined,
      place: typeof data.place === "string" ? data.place : undefined,
      people: typeof data.people === "string" ? data.people : undefined,
      day: typeof data.day === "string" ? data.day : undefined,
      month: typeof data.month === "string" ? data.month : undefined,
      time: typeof data.time === "string" ? data.time : undefined,
      externalUrl: typeof data.externalUrl === "string" ? data.externalUrl : undefined,
      imageUrl: typeof data.imageUrl === "string" ? data.imageUrl : undefined,
    }];
  });
}

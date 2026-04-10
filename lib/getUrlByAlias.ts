import getCollection, { URLS_COLLECTION } from "@/db";

export default async function getUrlByAlias(alias: string): Promise<string | null> {
    const collection = await getCollection(URLS_COLLECTION);
    const doc = await collection.findOne({ alias });

    if (!doc) return null;

    return doc.url as string;
}
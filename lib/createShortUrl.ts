"use server";

import { ShortUrl } from "@/types";
import getCollection, { URLS_COLLECTION } from "@/db";

export default async function createShortUrl(
    alias: string,
    url: string
): Promise<{ error?: string; result?: ShortUrl }> {

    // Validate URL
    try {
        new URL(url);
    } catch {
        return { error: "Invalid URL" };
    }

    const collection = await getCollection(URLS_COLLECTION);

    // Check if alias already exists
    const existing = await collection.findOne({ alias });
    if (existing) {
        return { error: "Alias already taken" };
    }

    //create the document and insert
    const doc = { alias, url };
    const res = await collection.insertOne(doc);

    if (!res.acknowledged) {
        return { error: "Failed to save" };
    }

    return {
        result: {
            id: res.insertedId.toHexString(),
            alias,
            url,
        },
    };
}
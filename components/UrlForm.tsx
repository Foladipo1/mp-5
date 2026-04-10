"use client";

import { useState } from "react";
import createShortUrl from "@/lib/createShortUrl";
import { ShortUrl } from "@/types";
import { Button, TextField, Alert } from "@mui/material";

export default function UrlForm() {
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<ShortUrl | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setResult(null);

        const res = await createShortUrl(alias, url);

        if (res.error) {
            setError(res.error);
        } else if (res.result) {
            setResult(res.result);
            setUrl("");
            setAlias("");
        }
    }

    const shortUrl = result
        ? `${window.location.origin}/r/${result.alias}`
        : null;

    return (
        <div className="flex flex-col items-center gap-4 w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                <TextField
                    label="Long URL"
                    variant="outlined"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    fullWidth
                />
                <TextField
                    label="Custom Alias"
                    variant="outlined"
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    required
                    fullWidth
                />
                <Button type="submit" variant="contained" fullWidth>
                    Shorten
                </Button>
            </form>

            {/*display error messaage */}
            {error && (
                <Alert severity="error" className="w-full">
                    {error}
                </Alert>
            )}

            {shortUrl && (
                <Alert severity="success" className="w-full">
                    Your short URL:{" "}
                    <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                        {shortUrl}
                    </a>
                </Alert>
            )}
        </div>
    );
}
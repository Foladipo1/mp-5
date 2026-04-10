import { redirect } from "next/navigation";
import getUrlByAlias from "@/lib/getUrlByAlias";

export default async function RedirectPage({ params }: { params: Promise<{ alias: string }> }) {
    const { alias } = await params;
    const url = await getUrlByAlias(alias);

    if (!url) {
        return (
            <main className="flex flex-col items-center justify-center min-h-screen">
                <h1 className="text-2xl font-bold">Alias not found</h1>
            </main>
        );
    }

    redirect(url);
}
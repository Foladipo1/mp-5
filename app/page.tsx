import UrlForm from "@/components/UrlForm";

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-black">
            <h1 className="text-4xl font-bold mb-8 text-white">URL Shortener</h1>
            <UrlForm />
        </main>
    );
}
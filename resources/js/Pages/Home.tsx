export default function Home() {
    return (
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold mb-4">
                    DIFANEX DIGITAL
                </h1>

                <p className="text-xl text-slate-300 mb-8">
                    Web & Mobile Application Development
                </p>

                <div className="space-y-2 text-slate-400">
                    <p>✓ Website Company Profile</p>
                    <p>✓ Sistem Koperasi</p>
                    <p>✓ SIMRS Integration</p>
                    <p>✓ Mobile Apps</p>
                    <p>✓ API Integration</p>
                </div>

                <button className="mt-8 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700">
                    Konsultasi Gratis
                </button>
            </div>
        </div>
    );
}
<svelte:head>
    <title>GPT Home OAuth Broker</title>
</svelte:head>

<div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4"
>
    <div
        class="bg-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-lg w-full text-center border border-white/10 shadow-2xl"
    >
        <div
            class="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/25"
        >
            <svg
                class="w-10 h-10 text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
        </div>

        <h1 class="text-3xl font-bold text-white mb-3">
            GPT Home OAuth Broker
        </h1>
        <p class="text-white/70 mb-8">
            This service handles OAuth authorization for GPT Home devices.
        </p>

        <div class="bg-white/5 rounded-xl p-6 text-left border border-white/10">
            <h2 class="text-lg font-semibold text-white mb-4">How it works</h2>
            <ol class="space-y-3 text-white/70 text-sm">
                <li class="flex gap-3">
                    <span
                        class="flex-shrink-0 w-6 h-6 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold"
                        >1</span
                    >
                    <span
                        >Click "Authorize" on your GPT Home device's web
                        interface</span
                    >
                </li>
                <li class="flex gap-3">
                    <span
                        class="flex-shrink-0 w-6 h-6 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold"
                        >2</span
                    >
                    <span>Log in to Spotify and grant permissions</span>
                </li>
                <li class="flex gap-3">
                    <span
                        class="flex-shrink-0 w-6 h-6 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold"
                        >3</span
                    >
                    <span
                        >Your device receives the authorization automatically</span
                    >
                </li>
            </ol>
        </div>

        <div class="mt-8 pt-6 border-t border-white/10">
            <p class="text-white/50 text-sm">
                Learn more at <a
                    href="https://github.com/judahpaul16/gpt-home"
                    target="_blank"
                    rel="noopener"
                    class="text-indigo-400 hover:text-indigo-300 underline"
                    >github.com/judahpaul16/gpt-home</a
                >
            </p>
        </div>
    </div>
</div>

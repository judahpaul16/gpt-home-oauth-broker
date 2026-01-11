<script lang="ts">
    import { onMount } from "svelte";

    let countdown = $state(5);

    onMount(() => {
        const interval = setInterval(() => {
            countdown--;
            if (countdown <= 0) {
                clearInterval(interval);
                window.close();
            }
        }, 1000);

        return () => clearInterval(interval);
    });
</script>

<svelte:head>
    <title>Spotify Authorized - GPT Home</title>
</svelte:head>

<div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4"
>
    <div
        class="bg-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full text-center border border-white/10 shadow-2xl"
    >
        <div
            class="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/25"
        >
            <svg
                class="w-10 h-10 text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
            >
                <path
                    d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
                />
            </svg>
        </div>

        <h1 class="text-2xl font-bold text-white mb-3">
            Authorization Successful!
        </h1>
        <p class="text-white/80 mb-2">
            Your GPT Home device has been authorized with Spotify.
        </p>
        <p class="text-white/60 text-sm mb-6">You can close this window now.</p>

        <div class="text-white/50 text-sm">
            Closing in {countdown} seconds...
        </div>
    </div>
</div>

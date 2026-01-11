<script lang="ts">
	import { page } from '$app/stores';

	const message = $derived($page.url.searchParams.get('message') || 'An unknown error occurred');
</script>

<svelte:head>
	<title>Authorization Failed - GPT Home</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
	<div class="bg-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full text-center border border-white/10 shadow-2xl">
		<div class="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/25">
			<svg class="w-10 h-10 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
				<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
			</svg>
		</div>

		<h1 class="text-2xl font-bold text-white mb-3">Authorization Failed</h1>

		<div class="bg-red-500/20 rounded-lg px-4 py-3 mb-4">
			<p class="text-red-400">{message}</p>
		</div>

		<p class="text-white/60 text-sm mb-6">Please close this window and try again from your GPT Home device.</p>

		<button
			onclick={() => window.close()}
			class="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white font-medium transition-all cursor-pointer"
		>
			Close Window
		</button>
	</div>
</div>

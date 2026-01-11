import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import type { RegisterDeviceRequest } from '$lib/types';
import { setPendingDevice } from '$lib/store';
import {
	generateCodeVerifier,
	generateCodeChallenge,
	generateState,
	buildAuthUrl,
	getRedirectUri
} from '$lib/spotify';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body: RegisterDeviceRequest = await request.json();

		const { device_id, client_id, client_secret, scopes } = body;

		if (!device_id || !client_id || !client_secret) {
			return json({ error: 'Missing required fields' }, { status: 400 });
		}

		// Generate PKCE values
		const codeVerifier = generateCodeVerifier();
		const codeChallenge = await generateCodeChallenge(codeVerifier);
		const state = generateState();

		// Store pending authorization
		setPendingDevice({
			device_id,
			client_id,
			client_secret,
			scopes: scopes || 'user-read-playback-state user-modify-playback-state user-read-currently-playing',
			state,
			code_verifier: codeVerifier,
			created_at: Date.now(),
			status: 'pending'
		});

		// Build auth URL
		const redirectUri = getRedirectUri();
		const authUrl = buildAuthUrl(client_id, redirectUri, scopes, state, codeChallenge);

		return json({
			auth_url: authUrl,
			device_id
		});
	} catch (error) {
		console.error('Register device error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};

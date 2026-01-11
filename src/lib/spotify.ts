import { env } from '$env/dynamic/private';

const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

/**
 * Generate a cryptographically random string for PKCE code verifier
 */
export function generateCodeVerifier(length = 64): string {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
	const array = new Uint8Array(length);
	crypto.getRandomValues(array);
	return Array.from(array, (byte) => chars[byte % chars.length]).join('');
}

/**
 * Generate SHA256 code challenge from verifier (for PKCE)
 */
export async function generateCodeChallenge(verifier: string): Promise<string> {
	const encoder = new TextEncoder();
	const data = encoder.encode(verifier);
	const digest = await crypto.subtle.digest('SHA-256', data);
	return btoa(String.fromCharCode(...new Uint8Array(digest)))
		.replace(/\+/g, '-')
		.replace(/\//g, '_')
		.replace(/=+$/, '');
}

/**
 * Generate a random state string
 */
export function generateState(): string {
	const array = new Uint8Array(32);
	crypto.getRandomValues(array);
	return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Build Spotify authorization URL with PKCE
 */
export function buildAuthUrl(
	clientId: string,
	redirectUri: string,
	scopes: string,
	state: string,
	codeChallenge: string
): string {
	const params = new URLSearchParams({
		client_id: clientId,
		response_type: 'code',
		redirect_uri: redirectUri,
		scope: scopes,
		state: state,
		code_challenge_method: 'S256',
		code_challenge: codeChallenge
	});

	return `${SPOTIFY_AUTH_URL}?${params.toString()}`;
}

/**
 * Exchange authorization code for tokens
 */
export async function exchangeCodeForTokens(
	code: string,
	clientId: string,
	clientSecret: string,
	redirectUri: string,
	codeVerifier: string
): Promise<{
	access_token: string;
	refresh_token: string;
	expires_in: number;
	error?: string;
}> {
	const response = await fetch(SPOTIFY_TOKEN_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization: 'Basic ' + btoa(`${clientId}:${clientSecret}`)
		},
		body: new URLSearchParams({
			grant_type: 'authorization_code',
			code,
			redirect_uri: redirectUri,
			code_verifier: codeVerifier
		})
	});

	const data = await response.json();

	if (!response.ok) {
		return {
			access_token: '',
			refresh_token: '',
			expires_in: 0,
			error: data.error_description || data.error || 'Token exchange failed'
		};
	}

	return {
		access_token: data.access_token,
		refresh_token: data.refresh_token,
		expires_in: data.expires_in
	};
}

/**
 * Refresh an access token
 */
export async function refreshAccessToken(
	refreshToken: string,
	clientId: string,
	clientSecret: string
): Promise<{
	access_token: string;
	refresh_token?: string;
	expires_in: number;
	error?: string;
}> {
	const response = await fetch(SPOTIFY_TOKEN_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization: 'Basic ' + btoa(`${clientId}:${clientSecret}`)
		},
		body: new URLSearchParams({
			grant_type: 'refresh_token',
			refresh_token: refreshToken
		})
	});

	const data = await response.json();

	if (!response.ok) {
		return {
			access_token: '',
			expires_in: 0,
			error: data.error_description || data.error || 'Token refresh failed'
		};
	}

	return {
		access_token: data.access_token,
		refresh_token: data.refresh_token, // May be undefined if not rotated
		expires_in: data.expires_in
	};
}

/**
 * Get the OAuth redirect URI for this broker
 */
export function getRedirectUri(): string {
	const baseUrl = env.PUBLIC_BASE_URL || 'https://gpt-home.judahpaul.com';
	return `${baseUrl}/spotify/callback`;
}

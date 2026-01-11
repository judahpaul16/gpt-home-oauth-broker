import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { getPendingDeviceByState, updatePendingDevice } from "$lib/store";
import { exchangeCodeForTokens, getRedirectUri } from "$lib/spotify";

export const GET: RequestHandler = async ({ url }) => {
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const error = url.searchParams.get("error");

    // Find the pending device by state
    if (!state) {
        return redirect(302, "/spotify/error?message=Missing+state+parameter");
    }

    const device = getPendingDeviceByState(state);

    if (!device) {
        return redirect(
            302,
            "/spotify/error?message=Invalid+or+expired+authorization+request",
        );
    }

    // Handle Spotify errors
    if (error) {
        updatePendingDevice(device.device_id, {
            status: "error",
            error: error,
        });
        return redirect(
            302,
            "/spotify/error?message=" + encodeURIComponent(error),
        );
    }

    if (!code) {
        updatePendingDevice(device.device_id, {
            status: "error",
            error: "No authorization code received",
        });
        return redirect(
            302,
            "/spotify/error?message=No+authorization+code+received",
        );
    }

    // Exchange code for tokens
    const result = await exchangeCodeForTokens(
        code,
        device.client_id,
        device.client_secret,
        getRedirectUri(),
        device.code_verifier,
    );

    if (result.error) {
        updatePendingDevice(device.device_id, {
            status: "error",
            error: result.error,
        });
        return redirect(
            302,
            "/spotify/error?message=" + encodeURIComponent(result.error),
        );
    }

    // Store tokens for the device to poll (credentials are NOT persisted)
    updatePendingDevice(device.device_id, {
        status: "authorized",
        access_token: result.access_token,
        refresh_token: result.refresh_token,
        expires_in: result.expires_in,
    });

    // Redirect to success page
    return redirect(302, "/spotify/success");
};

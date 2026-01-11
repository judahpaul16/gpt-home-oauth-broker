/**
 * Device registration pending OAuth authorization.
 * Stored in memory only - never persisted to disk.
 */
export interface PendingDevice {
    device_id: string;
    client_id: string;
    client_secret: string;
    scopes: string;
    state: string;
    code_verifier: string;
    created_at: number;
    status: "pending" | "authorized" | "error";
    error?: string;
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
}

/**
 * Request to register a device for authorization
 */
export interface RegisterDeviceRequest {
    device_id: string;
    client_id: string;
    client_secret: string;
    scopes: string;
}

/**
 * Response from device registration
 */
export interface RegisterDeviceResponse {
    auth_url: string;
    error?: string;
}

/**
 * Token polling response
 */
export interface PollTokenResponse {
    status: "pending" | "authorized" | "error";
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    error?: string;
}

import type { PendingDevice } from "./types";

/**
 * In-memory store for pending device authorizations.
 */
const pendingDevices = new Map<string, PendingDevice>();

// Clean up expired entries every 5 minutes
const CLEANUP_INTERVAL = 5 * 60 * 1000;
const EXPIRY_TIME = 10 * 60 * 1000; // 10 minutes

setInterval(() => {
    const now = Date.now();
    for (const [deviceId, device] of pendingDevices) {
        if (now - device.created_at > EXPIRY_TIME) {
            pendingDevices.delete(deviceId);
        }
    }
}, CLEANUP_INTERVAL);

export function setPendingDevice(device: PendingDevice): void {
    pendingDevices.set(device.device_id, device);
}

export function getPendingDevice(deviceId: string): PendingDevice | undefined {
    return pendingDevices.get(deviceId);
}

export function getPendingDeviceByState(
    state: string,
): PendingDevice | undefined {
    for (const device of pendingDevices.values()) {
        if (device.state === state) {
            return device;
        }
    }
    return undefined;
}

export function updatePendingDevice(
    deviceId: string,
    updates: Partial<PendingDevice>,
): void {
    const device = pendingDevices.get(deviceId);
    if (device) {
        pendingDevices.set(deviceId, { ...device, ...updates });
    }
}

export function deletePendingDevice(deviceId: string): void {
    pendingDevices.delete(deviceId);
}

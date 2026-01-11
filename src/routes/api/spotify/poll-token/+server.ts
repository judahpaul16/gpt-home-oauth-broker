import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getPendingDevice, deletePendingDevice } from '$lib/store';

export const GET: RequestHandler = async ({ url }) => {
	try {
		const deviceId = url.searchParams.get('device_id');

		if (!deviceId) {
			return json({ error: 'Missing device_id' }, { status: 400 });
		}

		const device = getPendingDevice(deviceId);

		if (!device) {
			return json({ status: 'pending' });
		}

		if (device.status === 'authorized') {
			// Return tokens and clean up
			const response = {
				status: 'authorized',
				access_token: device.access_token,
				refresh_token: device.refresh_token,
				expires_in: device.expires_in
			};

			// Delete after successful retrieval
			deletePendingDevice(deviceId);

			return json(response);
		}

		if (device.status === 'error') {
			const response = {
				status: 'error',
				error: device.error
			};

			// Delete after error retrieval
			deletePendingDevice(deviceId);

			return json(response, { status: 400 });
		}

		return json({ status: 'pending' });
	} catch (error) {
		console.error('Poll token error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};

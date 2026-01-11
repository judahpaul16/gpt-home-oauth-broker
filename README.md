# GPT Home OAuth Broker

OAuth authorization broker for GPT Home devices. This service handles Spotify OAuth flows for headless IoT devices that cannot directly receive OAuth callbacks.

## Overview

This broker implements the industry-standard pattern used by Google Home, Amazon Alexa, Sonos, and other IoT devices for OAuth authorization:

1. Device registers with the broker, providing its Spotify client credentials
2. User is redirected to Spotify to authorize
3. Broker receives the OAuth callback and exchanges the code for tokens
4. Device polls the broker to retrieve its tokens
5. Device refreshes tokens directly with Spotify (no broker involvement)

## API Endpoints

### POST `/api/spotify/register-device`

Register a device for Spotify authorization.

**Request Body:**
```json
{
  "device_id": "unique-device-identifier",
  "client_id": "spotify-client-id",
  "client_secret": "spotify-client-secret",
  "scopes": "user-read-playback-state user-modify-playback-state user-read-currently-playing"
}
```

**Response:**
```json
{
  "auth_url": "https://accounts.spotify.com/authorize?...",
  "device_id": "unique-device-identifier"
}
```

### GET `/api/spotify/poll-token`

Poll for authorization completion. Call this every 2-3 seconds after redirecting the user to the auth URL.

**Query Parameters:**
- `device_id`: The device ID from registration

**Response (pending):**
```json
{
  "status": "pending"
}
```

**Response (authorized):**
```json
{
  "status": "authorized",
  "access_token": "...",
  "refresh_token": "...",
  "expires_in": 3600
}
```

**Response (error):**
```json
{
  "status": "error",
  "error": "Error message"
}
```

### GET `/spotify/callback`

OAuth callback endpoint. Spotify redirects here after user authorization. This is not called directly by devices.

## Pages

- `/` - Home page with information about the service
- `/spotify/success` - Shown after successful authorization
- `/spotify/error` - Shown if authorization fails

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PUBLIC_BASE_URL` | Base URL for OAuth redirect URI | `https://gpt-home.judahpaul.com` |

## Deployment

This project uses `@sveltejs/adapter-node` for deployment. After building:

```bash
# Build the project
npm run build

# The output is in the `build` directory
node build
```

For production deployment, use a process manager like PM2:

```bash
pm2 start build/index.js --name gpt-home-oauth-broker
```

## Security Considerations

- Device credentials (client_id/client_secret) are stored in memory only
- Pending authorizations expire after 10 minutes
- Tokens are deleted from the broker after successful polling
- All communication should be over HTTPS in production

## License

MIT

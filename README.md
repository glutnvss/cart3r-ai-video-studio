# CART3R AI Video Studio

A mobile-friendly web app that turns a text idea into a generated vertical video using fal's Ovi text-to-video API.

## Requirements

- Node.js 20 or newer
- A fal account and API key. Video generation can use paid credits.
- A computer to run the backend. Open the web app from an iPhone on the same Wi-Fi network.

## Run it

1. Extract this project folder.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`.
5. Open `.env` and replace `your_fal_api_key_here` with your fal API key.
6. Start the app:

   ```bash
   npm start
   ```

7. On the computer, open `http://localhost:3000`.

## Open it on iPhone 13

1. Connect the iPhone and computer to the same Wi-Fi network.
2. Find the computer's local IPv4 address.
   - Windows: open Command Prompt and run `ipconfig`; look for the IPv4 Address under your Wi-Fi adapter.
   - Mac: System Settings → Wi-Fi → Details → TCP/IP.
3. On the iPhone, open Safari and visit `http://COMPUTER-IP:3000` (replace with the computer's local IP).
4. If the computer firewall asks, allow Node.js on your private/home network.

The computer must remain on and running the server while you use the app from your iPhone.

## Security

- Keep `FAL_KEY` in `.env` on the server only.
- Never paste the key into `public/index.html`, screenshots, chats, or a public repository.
- Do not upload `.env` to GitHub.
- The server exposes only a generation endpoint and a health check. Add authentication and rate limiting before deploying it publicly.

## What it does / limitations

- Accepts a text idea and visual style.
- Sends an enhanced prompt to `fal-ai/ovi`.
- Requests vertical portrait output (`512x992`) and optional generated audio.
- Returns the provider's MP4 URL for preview and saving.
- The provider decides the actual clip duration. This starter app does not promise a 60-second finished edit, multi-scene assembly, or guaranteed narration.

## Provider documentation

- fal Ovi text-to-video: https://fal.ai/models/fal-ai/ovi/api
- fal client quickstart: https://fal.ai/docs


# YouTube Smart Quizzer: Developer Guide

This project is a Simulation Demo. If you want to transform it into a real **Chrome Browser Extension**, follow this technical roadmap:

## 1. Core Technology Stack (Recommended)
*   **Frontend Framework**: **React**. Preferred for extension UI, perfectly handles complex quiz states.
*   **Styling**: **Tailwind CSS**. Fast implementation of responsive, polished interfaces.
*   **Build Tool**: **Vite** + **@crxjs/vite-plugin**. Allows you to develop extensions like standard Web Apps with HMR support.
*   **Language**: **TypeScript**.

## 2. Extension-Specific Features
In a real extension, you don't need to search for video info online; you can get it directly from the page:
*   **Fetch Transcripts**: Use `Content Scripts` to inject into the YouTube page. Use DOM operations (like `document.querySelector`) to read YouTube's built-in transcript container.
*   **Get Video ID**: Use `chrome.tabs.query` to get the current tab's URL.

## 3. Deployment & Security
*   **Development**: No deployment needed. Check "Developer Mode" in the Chrome Extensions management page and click "Load unpacked extension".
*   **Production**: 
    *   To keep your API Key private, wrap your AI calls in a **Vercel Serverless Function** or **Cloudflare Worker** (usually free for this usage).
    *   The extension frontend only requests your API, and the backend communicates with Gemini.

## 4. Current Demo Logic
Since this environment is a Web Sandbox, it cannot read your other YouTube tabs. Therefore, this demo uses **Gemini's Search Grounding (googleSearch)**.
When you enter a URL, Gemini will:
1. Search the web for video metadata.
2. Attempt to understand the video theme.
3. Generate a quiz based on found info.

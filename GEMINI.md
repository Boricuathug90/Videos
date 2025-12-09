# Project Overview

This project is a simple web-based video player that randomly plays videos from a predefined list. The video player can embed videos from YouTube and Twitch. The list of videos is stored in the `Videos.txt` file.

## Main Technologies

*   HTML
*   CSS
*   JavaScript

## Architecture

The project consists of three main files:

*   `index.html`: The main HTML file that defines the structure of the web page.
*   `style.css`: The CSS file that styles the web page.
*   `script.js`: The JavaScript file that contains the logic for the video player.

The `script.js` file fetches the list of video URLs from `Videos.txt` and then randomly selects one to display. It uses the YouTube Player API to embed YouTube videos and the Twitch Player API to embed Twitch streams or VODs.

# Building and Running

1.  **Run a local web server:**
    *   You can use any local web server to run this project.
    *   A simple way is to use Python's built-in HTTP server:
        ```bash
        python3 -m http.server
        ```
    *   Or you can use `npx`:
        ```bash
        npx http-server
        ```

2.  **Open in your browser:**
    *   Open your web browser and navigate to `http://localhost:8000` (or the appropriate port for your web server).

# Development Conventions

*   The video URLs should be placed in the `Videos.txt` file, with each URL on a new line.
*   The `script.js` file is responsible for handling the video playback logic.
*   The `style.css` file is used for styling the web page.
*   The YouTube Player API is used to embed YouTube videos.
*   The Twitch Player API is used to embed a Twitch stream or VOD.

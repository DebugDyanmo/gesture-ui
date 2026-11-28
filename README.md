# Gesture UI

Control floating holographic panels with hand gestures using your webcam.
Built with plain HTML, CSS, JavaScript and [MediaPipe Hands](https://developers.google.com/mediapipe).

## Features
- Real-time tracking of up to two hands
- Glowing hand skeleton drawn over the mirrored webcam feed
- Pinch (thumb + index finger) to grab and move floating panels

## Run locally
```bash
git clone https://github.com/DebugDyanmo/gesture-ui.git
cd gesture-ui
python -m http.server 8000
```
Open http://localhost:8000 in Chrome and allow camera access.

## Privacy
All tracking runs in your browser. The camera feed is never uploaded or stored.

## Roadmap
- Smoothing to reduce jitter
- Two-hand zoom
- Swipe gestures

# Eye Controlled Mouse Using Regression Based Gaze Estimation

[Visit the website](https://eyecontrolledmouse.vercel.app/) or [download the Windows installer](https://github.com/Hemanthsai8449/eye-controlled-mouse/releases/download/v1.0.1/GazeMouseSetup.exe).

The desktop app uses a webcam to control the pointer on a Windows 10 or 11 x64 PC. Start in preview mode to practice before enabling cursor control. Camera frames are processed locally.

## Windows installation

1. Download the installer from the release above. The installer is unsigned. Check the publisher and file hash before opening it.
2. Open GazeMouseSetup.exe, choose **Install Gaze Mouse**, then double-click the **Eye Controlled Mouse** desktop icon.
3. Choose **Try preview** and follow the calibration targets. Press Space in the app to pause tracking.

SHA-256 for the Windows installer

`6a6a6dfc30f34f0df812bbce44eca720e4d44b5b20c17dca615c7db45e53e0fc`

## Website

This repository contains the static installation website. The Windows package is attached to the GitHub release. Run `python -m http.server 8000 --directory public` to preview the page. Vercel serves the files in `public` without a build step.

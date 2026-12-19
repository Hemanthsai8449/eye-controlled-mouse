# Eye Controlled Mouse Using Regression Based Gaze Estimation

[Visit the website](https://eyecontrolledmouse.vercel.app/) or [download the Windows installer](https://github.com/Hemanthsai8449/eye-controlled-mouse/releases/download/v1.1.0/GazeMouseSetup.exe).

The desktop app uses a webcam to control the pointer on a Windows 10 or 11 x64 PC. Start in preview mode to practice before enabling cursor control. Camera frames are processed locally.

## Windows installation

1. Download the installer from the release above. The installer is unsigned. Check the publisher and file hash before opening it.
2. Open GazeMouseSetup.exe, choose **Install Gaze Mouse**, then double-click the **Eye Controlled Mouse** desktop icon.
3. Choose **Try preview** and follow the calibration targets. Press Space in the app to pause tracking.

SHA-256 for the Windows installer

`e773a6674b8ea066a2181b439430f9fdc8f501ebd0b20580dc77e4a9cfa57c8a`

## Website

The site serves `public/` and two Vercel Functions. Run `npm ci`, then `npm test`. Use `vercel dev` with a private development Blob store to preview the full page.

Version 1.1 asks for a one-time 1–5 star rating on exit after 10 seconds of tracking. Closing without submitting leaves the rating required on the next launch. The app remembers a submitted rating in the Windows profile and retries pending uploads when it starts. It sends only the score and a random ID.

`/api/ratings` stores one private record per hashed ID using the linked Vercel Blob store. Its public response contains only the average and count. `/api/downloads` counts GitHub installer downloads across published releases, including repeat downloads. It does not measure installations or unique people.

const action = document.querySelector('.cta');
const feedback = document.querySelector('#download-status');
if (!/Windows NT/i.test(navigator.userAgent) || navigator.userAgentData?.mobile || /Windows Phone/i.test(navigator.userAgent)) {
  action.hidden = true;
  feedback.textContent = 'Open this page on a Windows PC to download Eye Controlled Mouse.';
  const navLink = document.querySelector('.small');
  navLink.href = '#requirements';
  navLink.textContent = 'Requirements';
} else {
  action.addEventListener('click', () => {
    feedback.textContent = 'Open GazeMouseSetup.exe and select Install Gaze Mouse. Setup adds an Eye Controlled Mouse icon to your desktop.';
  });
}

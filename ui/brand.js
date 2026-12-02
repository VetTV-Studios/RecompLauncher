// The launcher's name, in one place for everything the window draws. The name the operating
// system and the installer use is `productName` (and the window title) in
// src-tauri/tauri.conf.json: keep the two in step. The bundle identifier and the
// recomplauncher:// scheme in that file are not branding — they name the data folder and the
// protocol, and changing them would leave players' libraries behind. Sentences that mention
// the launcher stay where they are written, so they are translated with the rest of the text;
// this is for the bare name (the title, the wordmark's spoken name, About).
window.BRAND = {
  name: 'RecompLauncher',
  site: 'https://recomplauncher.com',
};
document.title = BRAND.name;

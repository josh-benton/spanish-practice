/* Firebase web config. These values are not passwords: the database rules and App Check decide who gets in. */
window.APP_CONFIG = {
  apiKey: "AIzaSyD3QNkPzNqk8MERf9OHWSYQLeI2mtfw5-U",
  authDomain: "spanish-training.firebaseapp.com",
  projectId: "spanish-training",
  storageBucket: "spanish-training.firebasestorage.app",
  messagingSenderId: "629212185286",
  appId: "1:629212185286:web:1b97b5507a9818f042cdc7",
  /* reCAPTCHA Enterprise site key for App Check. Google's AI refuses requests until this is filled in. */
  appCheckKey: "6Lc8yVEuAAAAABsLT2-K43CFvEoI26Eece6Pu-C4",
  /* The better model has a small free daily limit, the light one a larger limit. */
  models: { best: "gemini-3.6-flash", light: "gemini-3.5-flash-lite" },
  /* Colombian speech. "co" is the name of a voice from Google's voice library. */
  voice: { co: "Kore", models: ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"] }
};

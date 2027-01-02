SALONE VOICE AI: GitHub + Vercel + Firebase

A. Firebase (console.firebase.google.com)
 1. Create a project. Open Firestore Database and create a database in production mode.
 2. In the Rules tab, paste the contents of firestore.rules and publish.
 3. Project settings > Service accounts > Generate new private key. Keep this file secret.

B. Claude API (platform.claude.com)
 Create an API key and set a monthly spending limit.

C. GitHub
 Create a private repository. Upload everything INSIDE the unzipped folder
 (api, lib, public and the other files). Never upload the key file.

D. Vercel (vercel.com)
 1. Add New > Project, import the repository, framework preset: Other.
 2. Environment Variables:
    ANTHROPIC_API_KEY         your API key
    ADMIN_PASSWORD            a long password (8+ characters)
    FIREBASE_SERVICE_ACCOUNT  the whole text of the Firebase key file
    DAILY_LIMIT               optional, default 500
 3. Deploy. If you change a variable later, redeploy.

E. Phone
 Android Chrome: menu > Add to Home screen or Install app.
 iPhone Safari: Share > Add to Home Screen.

F. Your own voice (elevenlabs.io)
 1. Make an Instant Voice Clone of YOUR voice from a clean recording (check which plan allows it).
 2. In Vercel add ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID, then redeploy.
    Optional: VOICE_DAILY_LIMIT (default 200).

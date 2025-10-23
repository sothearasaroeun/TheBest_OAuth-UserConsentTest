"# TheBest_OAuth-UserConsentTest" 

## Project Goal
To confirm that The Best can securely request and receive GitHub permissions using OAuth 2.0 and user consent.

## Setup (owner / team)
1. Register a GitHub OAuth App (owner of the test app):
   - GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Name: "Your OAuth Name"
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/auth/github/callback`
   - Save `Client ID` and `Client secret`

2. Clone this repo:
Open your terminal and run:
git clone <https://github.com/sothearasaroeun/TheBest_OAuth-UserConsentTest.git>
cd oauth_test
npm install

3. Create Environment File
Duplicate the example environment file:
cp .env.example .env
Then fill in:
•	GITHUB_CLIENT_ID
•	GITHUB_CLIENT_SECRET
•	GITHUB_CALLBACK_URL
(You can get these from your GitHub Developer Settings → OAuth Apps.)

4. Start the Server
npm run dev

5. Begin the Test
Open your browser and go to: http://localhost:3000
You will be redirected to the GitHub login and consent page.
Approve the app’s request for access.


6. Observe the Result
•	After authorization, you’ll be redirected back to the app.
•	You should see a message confirming “Authentication successful.”
•	Click “View Profile” your GitHub username and profile info should appear.

Expected Outcome:
If you see your GitHub username displayed, the test is successful, your app can request and receive GitHub permissions correctly.
If an error appears, check:
•	Your GITHUB_CALLBACK_URL matches exactly with your OAuth app setting.
•	Your .env contains the correct client ID and secret.

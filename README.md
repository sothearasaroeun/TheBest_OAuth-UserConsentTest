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
•	Open your browser and go to: http://localhost:3000
•	Click the “Sign in with GitHub” button.
•	GitHub will show a page asking for permission to access your repositories and profile data.
•	Click Authorize to allow TheBest to connect to your GitHub account. This step grants user consent.

6. Receive and Process the Authorization Code
•	After authorization, you’ll be redirected back to the app with a temporary authorization code.
•	You should see a message confirming “Authentication successful.”
•	The app automatically exchanges this code for an access token (you don’t need to do anything here).
•	If successful, you’ll see a message like “Authentication successful” on the app’s page.

7. Test GitHub API Access
•	In the app, click “View Profile” to see your GitHub username and profile details, confirming the access token works.

To test further actions (like creating a repository):
•	Use the app’s interface or send a request to an endpoint like /create-repo (if available in the test app).
•	For example, creating a repository shows the app can perform authorized actions on your GitHub account.
•	If you see your profile or can create a repository, the OAuth setup is working correctly.

8. Fix Common Problems
If an error appears, check:
•	Your GITHUB_CALLBACK_URL matches exactly with your OAuth app setting.
•	Your .env contains the correct client ID and secret.
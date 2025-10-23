import express from "express";
import session from "express-session";
import dotenv from "dotenv";
import fetch from "node-fetch";
import crypto from "crypto";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

// Step 1: Start OAuth flow
app.get("/auth/github", (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  req.session.state = state;

  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: process.env.GITHUB_CALLBACK_URL,
    scope: "repo read:user user:email",
    state
  });

  res.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
});

// Step 2: GitHub redirects back with code
app.get("/auth/github/callback", async (req, res) => {
  const { code, state } = req.query;
  if (state !== req.session.state) return res.status(403).send("State mismatch. Possible CSRF.");

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json"
    },
    body: new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: process.env.GITHUB_CALLBACK_URL,
      state
    })
  });

  const data = await response.json();

  if (data.error) {
    console.error("Token error:", data);
    return res.status(400).send(`Error: ${data.error_description || data.error}`);
  }

  req.session.token = data.access_token;

  res.send(`
    <h2>Authorization Successful</h2>
    <p>Your app has received a real GitHub access token.</p>
    <p><a href="/profile">View GitHub Profile →</a></p>
  `);
});

// Step 3: Use access token to call GitHub API
app.get("/profile", async (req, res) => {
  const token = req.session.token;
  if (!token) return res.redirect("/auth/github");

  const profile = await fetch("https://api.github.com/user", {
    headers: { Authorization: `token ${token}` }
  }).then(res => res.json());

  res.send(`
    <h2>GitHub Profile Data</h2>
    <pre>${JSON.stringify(profile, null, 2)}</pre>
    <a href="/">← Back to Start</a>
  `);
});

// Root route
app.get("/", (req, res) => {
  res.send(`
    <h2>The Best OAuth & User Consent Test</h2>
    <p><a href="/auth/github">Sign in with GitHub</a></p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const post = {
    blocks: [
        { type: "p", text: "Both Auth0 and Keycloak are identity providers that speak the same standards: OAuth 2.0 for access, and OpenID Connect for login. Learn the flow once and you can use either." },

        { type: "h2", text: "The flow for web and mobile apps" },
        { type: "flow", caption: "Authorization code flow with PKCE. Your app never sees the password.", steps: [
            ["App", "creates a secret verifier"],
            ["Provider", "user logs in here"],
            ["App", "receives a short code"],
            ["Provider", "code plus verifier for tokens"],
            ["API", "receives the access token"],
        ] },
        { type: "p", text: "PKCE protects the code. Even if another app intercepts it, it is useless without the verifier that only your app knows." },
        { type: "code", lang: "javascript", code: `import { createHash, randomBytes } from "node:crypto";

export function createPkcePair() {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}` },
        { type: "p", text: "In practice your SDK does this for you. It's still worth knowing what happens." },

        { type: "h2", text: "Three tokens, three jobs" },
        { type: "table", head: ["Token", "For", "Send it to"], rows: [
            ["ID token", "Telling the app who logged in", "Nobody. Only the app reads it"],
            ["Access token", "Calling an API", "The API"],
            ["Refresh token", "Getting a new access token", "Only the provider"],
        ] },
        { type: "p", text: "A common mistake is sending the ID token to the API. Use the access token." },

        { type: "h2", text: "What the API must check" },
        { type: "code", lang: "javascript", code: `import { createRemoteJWKSet, jwtVerify } from "jose";

const ISSUER = "https://login.example.com/";
const keys = createRemoteJWKSet(new URL(ISSUER + ".well-known/jwks.json"));

export async function requireUser(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Missing token" });
  }
  try {
    const { payload } = await jwtVerify(token, keys, {
      issuer: ISSUER,
      audience: "tasks-api",
      algorithms: ["RS256"],
    });
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}` },
        { type: "ul", items: [
            ["Signature", "proves the provider created the token."],
            ["Issuer", "proves it was your provider."],
            ["Audience", "proves the token was meant for this API."],
            ["Expiry", "the library checks it for you."],
            ["Algorithm", "fixed by you, never read from the token."],
        ] },
        { type: "p", text: "The exact address of the keys differs between providers. Take it from the jwks_uri field of the provider's discovery document." },

        { type: "h2", text: "Where to keep tokens" },
        { type: "ul", items: [
            ["Mobile", "the platform's secure storage, such as Keychain or Keystore."],
            ["Web", "an HttpOnly cookie set by your backend is the safest. Anything in localStorage can be read by any script on the page."],
        ] },

        { type: "h2", text: "Auth0 or Keycloak?" },
        { type: "table", head: ["", "Auth0", "Keycloak"], rows: [
            ["Runs", "As a service", "On your own servers"],
            ["Cost", "Grows with users and features", "Free software, plus your time"],
            ["Updates and uptime", "Their job", "Your job"],
            ["Data location", "Regions they offer", "Anywhere you like"],
        ] },
        { type: "p", text: "Choose Auth0 to start quickly with a small team. Choose Keycloak when data must stay on your own servers, or when user numbers make a service too expensive." },
    ],
};

export default post;

# Vercel Code Verification

This project keeps the correct code on the server, not in `index.html` or browser JavaScript.

## Deploy

1. Upload the contents of this folder to a GitHub repository.
2. Import that repository into Vercel.
3. In Vercel, open **Project → Settings → Environment Variables**.
4. Add:
   - Name: `VERIFICATION_CODE`
   - Value: `1936`
   - Environment: Production (and Preview/Development too if you need them)
5. Save, then redeploy the project.

The code is **1936**. Keep it private. Do not put it in the HTML or commit it into a public repository.

The browser sends entered digits to `/api/verify`; the Vercel serverless function compares them against the environment variable. Inspecting the page can reveal the API endpoint and its behavior, but not the correct code.

For a real public-facing authentication system, also add rate limiting and abuse protection. This simple demo endpoint does not include those protections.

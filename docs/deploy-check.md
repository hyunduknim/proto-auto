# Is my push live?

A push to `main` is put on the site by Cloudflare Workers Builds (check run "Workers Builds: protonumber").

- `success`, with a "Version ID" in its summary: live about half a minute after the push.
- `failure`, with no Version ID, after 15 to 19 seconds: NOT live, the site keeps the version before it. Seen on
  c1722c8, b6c3ecd, 1dbb2cb, e000f8f (12/29 evening) and 8edb5a6 (12/29 22:14 KST). Each earlier one went live
  only because the next push carried the same code and its build passed, so the code itself was fine.
  The reason is in the Cloudflare build log, which these sessions can't open.

Always look at the live page after a push. If the check failed, the next build carries the change.

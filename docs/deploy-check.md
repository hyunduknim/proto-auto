# Is my push live?

A push to `main` is put on the site by Cloudflare Workers Builds, about half a minute after the push.

The check run "Workers Builds: protonumber" can mislead. When the same commit is also pushed to a working branch,
that branch gets its own build, which fails, and GitHub shows only the newest of the two. List both:

    gh api "repos/hyunduknim/proto-auto/commits/<sha>/check-runs?filter=all&check_name=Workers%20Builds:%20protonumber"

The run with `success` and a "Version ID" in its summary is the one from `main`. Pushing only to `main` avoids the mix-up.
Always look at the live page too, and reload it once the build has finished.

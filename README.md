# eArenaBet: GitHub + Supabase

## 1. Supabase
1. Create a project at supabase.com.
2. Authentication -> Providers -> Email: turn OFF "Confirm email" (users sign in with phone + password).
3. SQL Editor: paste all of `supabase.sql` and run it.
4. Project Settings -> API: copy the Project URL and the `anon public` key into `config.js`.
   Never use the `service_role` key in the site.
5. Open the site, register with your phone, then run in SQL Editor:
   `update profiles set role='admin' where phone='2557XXXXXXXX';`

## 2. GitHub Pages
1. Create a repo, upload `index.html`, `config.js`, `backend.js`.
2. Settings -> Pages -> Deploy from branch `main` / root. Your site opens at `https://<user>.github.io/<repo>/`.

## 3. Using it
- Admin: open `https://.../#admin` while logged in as admin. Change the hero image, add matches, approve deposits/withdrawals, settle results (winners are paid automatically).
- Players: register (18+), request a deposit (admin approves after the mobile money payment arrives), bet, request a withdrawal.

## Limits (be honest with yourself before going live)
- Deposits and withdrawals are approved by hand. Automatic M-Pesa/Tigo/Airtel/Halotel needs a payment provider and a Supabase Edge Function.
- Virtual games and casino games are demo only. Real ones need a licensed provider and server-side random results.
- Odds are entered by admin. Payout = stake x odds on the server; the bonus and tax rates in the page script (`CFG`) are not applied server-side, keep them at 0 until you add them to `settle_match`.
- Running a betting business needs a licence from the Gaming Board of Tanzania, and you must keep 18+ rules and responsible gambling tools.
- Test everything with fake money first. I have not run this against a live Supabase project.

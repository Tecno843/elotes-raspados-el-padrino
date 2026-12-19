  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Architecture
- Keep the restaurant experience on the `/` route with local section anchors; it is a single-page menu and ordering flow.
- Keep menu facts in `src/lib/menu.ts`, order calculations in `src/lib/cart.ts`, and all browser cart persistence behind `src/lib/cart-storage.ts` so storage can later move to a backend without changing the UI.



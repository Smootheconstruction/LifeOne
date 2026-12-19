# World Connect: history restoration privacy regression

Manual, not executed. Protected staging only; use existing approved test identities A and B in the same browser profile. Use synthetic markers only.

1. In tab 1 as A open world-connect.html. Open a conversation, type an unsent marker and note a synthetic profile marker. Navigate in that tab to a neutral same-origin page.
2. In tab 2 sign out A. Return to tab 1 using Back. Repeat from scratch with B signed in after sign-out, then with network offline just before Back.
3. Check the first visible frame and settled UI. Fail for any flash of A's profile, thread, draft, pending requests or safety data, or enabled stale send/respond/block controls. Offline or unknown identity must fail closed. Reconnect and check delayed loadMessages, loadFriends and loadSafety results cannot repopulate A's data.
4. Control: repeat without changing A's session online; verify messaging recovers for the correct identity. Repeat with Forward where applicable.

Record browser/version, commit, scenario and pass/fail only. Observe pageshow.persisted via debugger; false means normal navigation, not cache coverage. If no true event occurs mark cache case inconclusive. Never retain tokens or private content. This does not test database policies.

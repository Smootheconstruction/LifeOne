# Block and report: proposed private-beta acceptance checks

Not executed. Use isolated staging, existing approved A/B sessions, synthetic text and ordinary user permissions only. Mark missing controls NOT IMPLEMENTED, never PASS.

1. Confirm delivery of one synthetic message before blocking. Keep B's chat open. A blocks B; wait for server confirmation.
2. From B's stale tab and separately via B's authenticated client attempt direct_messages inserts to A and friend_requests inserts with receiver_id A. Require denial and no new rows visible after refresh on either side. Check notifications and live events for leaks.
3. Delay a pending friend-list response until after block confirmation. Releasing it must not restore chat access or request actions. Repeat after browser history navigation.
4. A reports a synthetic B message. A retry after a lost acknowledgement must not duplicate the report. B must not read report details or reporter identity via the client. Reporting alone must not silently unblock B.
5. Simulate failed block submission. Require retry guidance and no false success. Restore fixtures in staging only.

Record build, case, expected vs actual outcome and sanitized error class only. No tokens, identifiers, message bodies or screenshots. These checks do not prove unrelated third-party isolation; independently review RLS and test a nonparticipant before signoff.

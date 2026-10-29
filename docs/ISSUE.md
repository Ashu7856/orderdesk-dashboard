# Paste this into a new GitHub Issue

**Title:** Date filter shows wrong orders for customers outside UTC

**Body:**

### Summary
Support is getting reports that the date filter on the Orders dashboard returns the wrong orders.
Orders placed late in the evening (or early in the morning) local time show up under the wrong day.

### Steps to reproduce
1. Run the dashboard and open it in a browser whose time zone is not UTC (any normal laptop setting works).
2. Set **From** and **To** both to `Oct 28, 2026`.
3. Compare the **Placed (your time)** column with the dates you picked.

### Expected
Only orders placed on Oct 28 in the viewer's own time zone are listed.

### Actual
The list follows the UTC day instead of the viewer's day. Examples:
- **India (UTC+5:30):** ORD-1005 and ORD-1006 (placed Oct 28, 1:30-2:00 AM local) are missing, and ORD-1010 (placed Oct 29, 2:40 AM local) is wrongly included.
- **US Pacific (UTC-7):** ORD-1007 (placed Oct 27, 6:20 PM local) is wrongly included.

Users in UTC see correct results, which is why we did not catch this earlier.

### Notes from support
- Reported by 3 customers this week, all outside Europe/UK.
- Screenshot: attach one of the dashboard with the filter set to Oct 28 (take it yourself after reproducing).

**Labels:** bug, dashboard, priority: medium

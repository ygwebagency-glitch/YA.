# YA. Studio - Permanent Real Data Requirements

## Mandatory data integrity

Never display dummy impressions, clicks, views,
visitor counts, conversions or business metrics.

Unavailable values must remain null.

Zero is permitted only when a successful data
query establishes that the measured value is zero.

No randomly generated chart values.

## First-party website analytics

Collect actual page-view and interaction events.
Use server-side receipt timestamps.
Deduplicate events using unique event identifiers.
Exclude known bots and admin/development traffic.
Respect applicable privacy and consent requirements.

Active visitors use a rolling activity window.
Unique visitors are estimates, not exact people counts.

Target dashboard refresh interval: 15 seconds.

## Google Search Console

Use the authorized Search Console API.
Retrieve actual search impressions and clicks.
Preserve Google reporting date boundaries.
Show provisional and delayed data honestly.
Never describe delayed search metrics as live.

## Google Analytics

Use authorized GA4 reporting APIs where applicable.
Distinguish real-time reporting from processed reports.

## Dashboard

Show source, last synchronization and data freshness.

Support date filters, comparisons and CSV export.

Display first-party timestamps in Asia/Karachi.

Tracking must run on the hosted website independently
of whether the Windows desktop application is open.

## Failure handling

Display unavailable or stale states.
Do not silently replace missing data with zero.
Retain the last successful synchronization timestamp.

## Limitations

Ad blockers, consent, network failures, bot filtering
and provider delays can affect reporting completeness.

No claim of perfectly complete or instantaneous data.

## Implementation

Stage 015-K implements analytics collection,
reporting, synchronization and dashboard integration.

Neon and external provider connections are pending.
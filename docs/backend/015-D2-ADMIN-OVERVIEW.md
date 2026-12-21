# YA. Studio - Business Overview

## Components

AdminOverview
OverviewHeader
MetricCard
SearchPerformance
TrafficSources
RecentActivity
QuickActions
usePakistanClock

## Metrics

Search impressions
Search clicks
Live visitors
Conversion rate
Active projects
Unread messages
Total clients
Pending bookings

## Data integrity

All unavailable metrics use null, not zero.
No sample business records are presented as real.

The chart grid and traffic ring are empty-state
illustrations, not measured data visualizations.

## Reporting

The reporting period selector updates local UI state.
It does not query a connected analytics provider yet.

Live visitor counts will use a separate rolling window.
Business totals will use their own metric definitions.

Search Console dates must preserve source boundaries.

Conversion percentages are represented as
percentage-point values, such as 2.5 for 2.5 percent.

## Clock

The clock uses the device time displayed in Asia/Karachi.
It is not an authoritative server time source.

## Navigation

Metric cards and quick actions use the existing
AdminShell navigation callback.

## Security

Development preview only.
No private records or production authentication bypass.

## Pending

Database connection
Analytics API integration
Actual chart rendering
Traffic source aggregation
Activity feed
Synchronization and data freshness
Production authorization
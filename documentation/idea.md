# NotiMe — product vision

NotiMe is a browser-based hub for personal notifications from different sources. Its name combines “notify” and “me.” Users configure their own checks and, as part of the product direction, connect external apps through incoming webhooks. Notifications are brought together in one feed, with browser push to alert users outside the dashboard.

The goal is to avoid repeatedly checking for something manually and to unify notifications from otherwise separate tools.

## Product direction

The idea started with waiting for a book sequel: enter an anticipated URL such as `https://example.com/book-2` while it does not exist, then receive a notification when it returns HTTP 200. This is a one-time alert; the task completes after the condition is met. Page availability is a useful signal, not proof that the book has actually been released.

The initial audience is technically comfortable individuals who can configure URLs and connect tools. A second first-release use case is receiving notifications from an external app such as Uptime Kuma through a webhook, so those events appear in the same hub as personal checks. Each channel has its own webhook endpoint.

Later, NotiMe could serve more casual users through RSS subscriptions and predefined topics such as “Gaming,” which automatically deliver relevant news. These are future ideas, not first-release requirements. A predefined topic subscription is distinct from a user-created channel used to organize tasks. Shared workspaces and team collaboration are not defined.

## Core concepts

| Term | Meaning |
| --- | --- |
| NotiTask | A configured check that can produce a notification. |
| Channel | A user-defined group for tasks and incoming webhook events, such as “Gaming”; not a delivery method such as email. |
| Notification | An event received from a configured check or external source. |
| Main feed | The combined view of notifications across channels that have not been dismissed. |
| Incoming webhook | A channel-specific endpoint through which an external app sends events to that channel. |
| Browser push | A delivery method that alerts the user outside the in-app feed. |

A new user starts without configured tasks. Tasks are created within channels. Every channel has two tabs: **Tasks** for managing its NotiTasks and **Notifications** for its notification history. New notifications also appear in the main feed across channels. Dismissing a notification clears it from the main feed and removes its unread badge, while preserving it in its original channel's Notifications tab.

## Example journey

This example captures the original book-sequel use case.

1. A user expects a particular web page to appear, but its URL currently returns HTTP 404.
2. They create a channel, such as “Books.”
3. Inside that channel, they add a website-availability NotiTask and enter the URL.
4. NotiMe checks the URL in the background every 15 minutes, at a fixed interval the user cannot change.
5. When the URL returns HTTP 200, NotiMe creates one notification in the feed and sends browser push where enabled.
6. The task is marked complete and stops checking. Dismissing the notification removes it from the main feed; it remains available as read in the Books channel's Notifications tab.

Push delivery uses automatic fallback: notify a connected desktop browser, including when NotiMe is in the background; otherwise notify the user's phone. Connection detection and fallback timing still need implementation definitions. Remaining edge cases are in [features.md](features.md).

## External-app journey

1. A user creates a channel, such as “Infrastructure.”
2. They obtain that channel's webhook endpoint and configure an external app to send events to it.
3. An incoming event is assigned to that channel and appears in the combined feed.
4. The intended delivery flow alerts the desktop when available, otherwise the phone. Per-source push controls remain undefined.

Webhook events arrive from external apps rather than from scheduled URL checks. Endpoint authentication, payload format, and compatibility with tools such as Uptime Kuma still need specification and implementation validation.

## Initial scope

The first release includes accounts, channels with Tasks and Notifications tabs and individual webhook endpoints, one-time website-availability tasks checked every 15 minutes, a dismissible main feed, retained channel notification history, and browser push with desktop-to-phone fallback.

RSS and predefined news topics are future expansion ideas. Email, a native mobile app, shared channels, pricing, and paid plans have not been specified. Wanting phone notifications does not yet establish a native-app requirement.

Proposed success criterion: a technically comfortable user can configure a check without writing custom monitoring code, understand whether it is running, and receive one useful alert when its condition is met. They can also connect an external app to a channel and receive its events in the same feed. Delivery-time expectations and usage limits remain undecided.

## Reading guide and status

- [features.md](features.md) describes intended behavior and unresolved decisions.
- [main.png](main.png) is the original layout sketch: navigation and channels on the left, notification cards on the right, and account/settings controls at the bottom left. It predates the two-tab channel design; the written requirements take precedence. Sample content is illustrative. The blue dot's exact meaning and sidebar “Add” action are not yet defined.

The repository is an early prototype. Task creation currently simulates success rather than saving a task, and schedule/queue handlers use placeholder work. These documents describe the intended product, not a completed implementation.

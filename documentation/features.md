# NotiMe — features and open decisions

Read [the product vision](idea.md) first. The requirements below describe intended behavior, not necessarily implemented functionality. Recommendations at the end are proposals awaiting agreement.

## Accounts

Users can register and access a personal dashboard. Authentication and database technology are undecided. The original “Clerk or Postgres” note needs separating: authentication manages identity and sessions, while PostgreSQL stores application data.

## Notification delivery

The first release delivers notifications through the in-app feed and browser push. Push uses automatic desktop-to-phone fallback: notify the desktop when available; otherwise notify the phone. This is a delivery rule, not a development-order preference.

A desktop counts as available when its browser is connected, even if NotiMe is in the background. Active interaction with NotiMe is not required. Connection state controls the intended routing; reading an alert is a separate action.

Implementation decisions remain: how to detect and expire connection state, how long to wait before falling back, which device to choose when several desktops or phones are registered, and what happens when neither is available. Also define what happens if a desktop disconnects during delivery. Validate connection detection before promising reliable fallback behavior.

Recommended: explain how to enable push, show whether it is enabled, and retain feed notifications when permission is declined or push delivery fails. Supported browsers/devices, multi-device behavior, and delivery retries remain to be specified. Phone delivery does not yet imply a native mobile app.

## Feed

New notifications from every channel appear in the combined main feed and in their original channel's Notifications tab.

Dismissing a notification from the main feed:

- Hides it from the main feed.
- Preserves it in its original channel's Notifications tab.
- Marks it as read, removing its unread badge.

Dismissal does not permanently delete the notification. Main-feed visibility and read state are separate properties: dismissal changes both, but the behavior of simply opening a notification remains undecided. Channel-history retention duration is also undecided.

## Channels

NotiTasks can only be created in channels. Each channel has two tabs:

- **Tasks:** manage the channel's NotiTasks.
- **Notifications:** view notifications belonging to that channel, including items dismissed from the main feed. Dismissed items remain visible without an unread badge.

Each channel also has its own webhook endpoint; incoming events belong to that channel and appear in both its Notifications tab and the main feed. A notification can originate from a configured check or an external webhook event.

The default tab and placement of webhook configuration remain undecided. The original layout sketch predates this two-tab design; these written requirements take precedence.

## Add NotiTask

Always visible at the top right when viewing any channel.

- Select channel, defaults to current viewing one or "create channel"
- Select task type, no default.
- Next button to show task type specific configuration

### Task Types

#### Website availability

The user enters an anticipated URL that currently does not exist, such as a future book-sequel page. The confirmed trigger is HTTP 200, replacing the earlier “anything other than 404” rule. On success, create one notification, mark the task complete, and stop checking it. Deliver the notification through the feed and browser push where enabled.

Website checks run every 15 minutes. This interval is system-controlled and cannot be changed by the user. It is a polling cadence, not a guarantee of notification delivery within exactly 15 minutes; processing and delivery timing still need definition.

- URL input, no default

### Incoming webhooks

First-release requirement: external apps, such as Uptime Kuma, can send events into NotiMe through a webhook endpoint belonging to a channel. The endpoint determines the destination channel. This is inbound delivery to NotiMe.

The channel endpoint is independent of the URL polling schedule. Unlike a one-time website task, it must remain able to receive successive events.

Open decisions: define the accepted payload (for example, title, message, source, and destination link), sender authentication, credential revocation, duplicate handling, rate limits, and whether every incoming event triggers push. Whether webhook configuration is represented internally as a NotiTask is an implementation decision; users should not need to create a separate endpoint for each sender. Compatibility with a named external app must be verified during implementation.

### Future subscriptions

RSS subscriptions and predefined topics such as “Gaming” are future ideas aimed at less technical users. They are not first-release requirements. Topic subscriptions still need a definition of content sources, relevance, volume controls, and how resulting notifications are organized.

## Schedules

A recurring scheduler enqueues active website tasks for checking at the fixed 15-minute cadence. Queue workers perform the checks. Completed one-time tasks are no longer scheduled. Incoming webhooks are processed when received and do not wait for the website-check schedule.

## Proposed behavior to confirm

These recommendations fill gaps in the original notes; they are not yet agreed requirements.

### Ownership and onboarding

- Each user's channels, tasks, and notifications are private to their account.
- Each task belongs to one channel. A channel requires a name.
- An empty dashboard guides the user to create a channel and their first task.
- Invalid task configuration shows an error without losing entered values. A saved task appears in its channel with a visible status.

### Feed and task lifecycle

- Show newest notifications first, with a title, source task/channel, event time, and relevant destination link.
- Dismissing a notification affects that notification only; it does not implicitly delete its task.
- Make task status and the last check outcome visible, so users can distinguish “waiting” from “checks are failing.”

Decide whether tasks can be named, edited, paused, resumed, moved, or deleted. Also define channel renaming/deletion and what happens to notification history when a task or channel is deleted. Dismissal retains channel history and marks an item read; other read/unread actions, filtering, and bulk dismissal remain unspecified.

### What counts as website availability?

The confirmed condition is HTTP 200. Other response codes do not fulfill the task. An HTTP success response does not establish that the page contains the expected content or that a book is actually released.

Recommendation: treat 404 as “not available yet” and expose failed checks separately. Decide whether to follow redirects and accept a final HTTP 200, since a redirect to a generic homepage could otherwise produce a misleading alert.

Decisions needed:

- If a URL is already available at creation, notify immediately, reject it, or watch for a future transition?
- Can a completed task be manually restarted, or must the user create a new task?
- How should timeouts, blocked requests, redirects, and repeated failures appear to users?
- Are only public HTTP/HTTPS pages supported? Pages requiring login are not currently specified.

### Background processing

Recommended flow: find active tasks due for checking, enqueue work, perform each check, record its outcome and time, and generate a notification when the trigger rule is satisfied.

Checks should continue while the browser is closed. Retries and overlapping schedule runs should not create duplicate notifications. Implementation also needs a policy preventing requests to private/internal network addresses.

The check interval is fixed at 15 minutes. Expected notification delay, retry policy, request timeout, task limits, and notification retention duration remain undecided.

## Confirmed behavior examples

- A website check returns HTTP 200: create one notification, mark the task complete, and stop subsequent scheduled checks for that task.
- A valid webhook event reaches a channel endpoint: associate its notification with that channel and show it in the main feed and the channel's Notifications tab.
- A user dismisses an item in the main feed: it disappears there, remains in its original channel, and no longer has an unread badge.
- A desktop browser is connected while NotiMe is in the background: route push to desktop. If no desktop browser is connected, route to phone, subject to device setup and the remaining delivery rules.

## Product decisions to resolve first

1. How is browser connection state detected, and when should stale connection state trigger phone fallback?
2. What webhook payload and authentication method should senders use, and should every event trigger push?
3. How should redirects and URLs already returning HTTP 200 at creation be handled?
4. What do task deletion and channel deletion do to stored history, and what actions besides dismissal mark a notification read?
5. How should failures and delivery delays be shown to users?

The sketch also leaves the blue dot, sidebar “Add” button, and settings contents undefined. Decide whether task creation is available from the feed as well as channel views.

Resolve these decisions before treating this document as a complete implementation specification.

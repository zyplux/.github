# z1. [Refreshing bot review gates from GitHub events](z1-review-events.test.ts)

## z1.1 authenticating webhook deliveries

### z1.1.1 rejects forged deliveries before contacting GitHub

### z1.1.2 rejects malformed signed events

### z1.1.3 ignores repositories outside the organisation

### z1.1.4 respects the review ruleset exclusions

## z1.2 refreshing the aggregate review gate

### z1.2.1 refreshes thread resolution and reopening

### z1.2.2 refreshes posted and edited reviews

### z1.2.3 refreshes ready pull requests

### z1.2.4 refreshes bot summary edits and explicit review requests

### z1.2.5 refreshes Copilot check activity

### z1.2.6 refreshes a later Copilot workflow start

### z1.2.7 exposes dispatch failures for investigation

### z1.2.8 refreshes removed review requests

### z1.2.9 forwards the webhook head without fetching the pull request

## z1.3 ignoring unrelated activity

### z1.3.1 acknowledges irrelevant events without dispatching

### z1.3.2 exposes health without accepting other routes

### z1.3.3 ignores unrelated checks and workflows

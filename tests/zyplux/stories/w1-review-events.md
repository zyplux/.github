# w1. [Refreshing bot review gates from GitHub events](w1-review-events.test.ts)

## w1.1 authenticating webhook deliveries

### w1.1.1 rejects forged deliveries before contacting GitHub

### w1.1.2 rejects malformed signed events

### w1.1.3 ignores repositories outside the organisation

### w1.1.4 respects the review ruleset exclusions

## w1.2 refreshing the aggregate review gate

### w1.2.1 refreshes thread resolution and reopening

### w1.2.2 refreshes posted and edited reviews

### w1.2.3 refreshes ready pull requests

### w1.2.4 refreshes bot summary edits and explicit review requests

### w1.2.5 refreshes Copilot check activity

### w1.2.6 refreshes a later Copilot workflow start

### w1.2.7 exposes dispatch failures for investigation

### w1.2.8 refreshes removed review requests

### w1.2.9 forwards the webhook head without fetching the pull request

## w1.3 ignoring unrelated activity

### w1.3.1 acknowledges irrelevant events without dispatching

### w1.3.2 exposes health without accepting other routes

### w1.3.3 ignores unrelated checks and workflows

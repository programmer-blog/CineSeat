# CineSeat roadmap: booking features

Saved on 29 December 2026. Nothing here is built yet. Each feature starts with a short plan and needs "okay" or "go".

## Order

The database guarantees correctness first. Redis comes after that.

| # | Feature | Concepts | Done when |
|---|---|---|---|
| 1 | Seat map and simple login (JWT) | Authentication, data modelling | A logged in user sees the seats of a show |
| 2 | Seat reservation | Race conditions, atomic updates | Double booking is first shown, then fixed |
| 3 | Booking persistence | Unique constraints, transactions (replica set) | The database itself rejects a second booking |
| 4 | Redis seat holds | Distributed locking, leases | A held seat cannot be taken by another user |
| 5 | Reservation expiration | TTL, crash recovery | An abandoned or crashed hold frees the seat |
| 6 | Payment confirmation (fake provider) | Idempotency, retries | The same payment request twice makes one booking |
| 7 | Booking events | Transactional outbox | No event is lost if the app stops after saving |
| 8 | Search with Elasticsearch | Indexing, eventual consistency | Search works, MongoDB stays the source of truth |

## Alongside every feature

- A concurrency test: 100 users ask for one seat, exactly one gets it.
- Tests for the failure cases, not only the success path.

## Also planned

- Rate limiting.
- App metrics in Grafana.
- CI with GitHub Actions.

## Points to remember

- A Redis lock is not the guarantee. The unique index in the database is.
- Decide what happens when payment succeeds after the hold has expired.
- Store money as integers.
- Never delete bookings. Change their status.

## Start of the next session

Read this file, `plan.md` and `project-report.md`, then plan the next feature. Feature 2 needs a few seats to reserve, so begin with the seat data from feature 1. Login can follow.

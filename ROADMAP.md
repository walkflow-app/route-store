# Roadmap

What is being done on the route store, what comes next, and what may come later. The maintainer decides what moves into
*Now*. The app has [its own roadmap](https://github.com/walkflow-app/walkflow/blob/main/ROADMAP.md). Last updated: 2026-12-18.

## Now

Nothing in progress.

## Next

- **More routes:** lake loops in countries the store does not have yet.

## Later, maybe

- **Pictures at waypoints**, served from this repository
  ([the idea](https://github.com/walkflow-app/walkflow/blob/main/docs/ROUTE-STORE.md#later-maybe)); needs the app too.

## Done recently

- 2026-12-18: Spanish texts for all 21 routes, same facts and tracks, each revision up by one so an installed route can be updated ([#59](https://github.com/walkflow-app/route-store/pull/59)).
- 2026-11-26: a route's default speed is capped at 8 km/h ([#46](https://github.com/walkflow-app/route-store/pull/46)).
- 2026-11-25: city walks in Edinburgh ([#9](https://github.com/walkflow-app/route-store/pull/9)), Florence
  ([#10](https://github.com/walkflow-app/route-store/pull/10)), Paris ([#14](https://github.com/walkflow-app/route-store/pull/14)) and
  Prague ([#15](https://github.com/walkflow-app/route-store/pull/15)).
- 2026-11-14: city walks in Munich ([#13](https://github.com/walkflow-app/route-store/pull/13)) and Rome
  ([#16](https://github.com/walkflow-app/route-store/pull/16)).
- 2026-11-14: `main` only through pull requests with `check` and `tests` green; CI pushes `index.json` with a deploy key,
  the one thing the ruleset lets past.
- 2026-11-13: tooling to make and check routes moved here from the app; one route per pull request, a map of the route on
  every pull request; city walks in Amsterdam, Berlin, Budapest, Copenhagen, Lisbon and Lviv.

# Airline Company — implementation roadmap

This roadmap implements the confirmed first-release scope. Long-term features remain planned but are not part of the first release.

## Phase 1 — Project foundations
- [x] Inspect the existing browser prototype and repository.
- [x] Preserve the pre-development version on a dedicated backup branch.
- [x] Create a development branch so work can be reviewed before release.
- [x] Separate HTML, CSS and JavaScript into maintainable files.
- [x] Add versioned save data, validation and migration tests.
- [ ] Add a lightweight test harness and document the deployment workflow.

## Phase 2 — New game and airline creation
- [x] New-game flow with region selection and browser-based first launch.
- [~] Initial settings controls cover difficulty, starting year, economy, competitors, progression, speed and optional random events; further gameplay-rule controls remain.
- [x] Custom starting money, aircraft, routes, reputation and facilities (resource provisioning is staged with later gameplay systems).
- [~] Airline name and company profile are available; logo and brand-colour editing remains to be built.

## Phase 3 — Aircraft and fleet
- [x] Fictional manufacturers and aircraft catalogue.
- [x] Purchase and lease options.
- [x] Basic fleet availability and route assignment; advanced fleet management remains in progress.
- [ ] Cabin classes, seat layouts and capacity editor.
- [ ] Basic livery customisation and 2D aircraft presentation.

## Phase 4 — Airports and route management
- [ ] Real-world airport data, initially filtered by selected region.
- [ ] Interactive map and airport details.
- [ ] Route planning with distance, demand and profitability estimates.
- [ ] Scheduling and aircraft assignment.

## Phase 5 — Flight and passenger simulation
- [ ] Daily flight operation and aircraft tracking.
- [ ] Fixed route-based passenger demand for the first release.
- [ ] Economy, Premium Economy, Business and First Class.
- [ ] Ticket pricing and onboard service configuration.

## Phase 6 — Finances and competition
- [ ] Income, expenses, cash flow and basic financial summaries.
- [ ] Fuel and operating-cost changes.
- [ ] Basic AI airlines and route competition.
- [ ] Reputation and growth milestones.

## Phase 7 — Tutorials and interface
- [ ] Interactive first-game tutorial.
- [ ] Detailed in-game handbook.
- [ ] Management recommendations and warnings.
- [ ] Customisable dashboards, notifications and light/dark themes.

## Phase 8 — Testing and first release
- [ ] Mobile Safari and Chrome testing.
- [ ] Desktop browser testing.
- [ ] Save/reload, backup and recovery tests.
- [ ] Economy balancing and regression testing.
- [ ] Release checklist and GitHub Pages deployment.

## Explicitly deferred
Cargo, charter/private aviation, player-owned airports, aviation subsidiaries, manufacturing, advanced research, multiplayer, player accounts, cloud saves and social systems are later-update features.

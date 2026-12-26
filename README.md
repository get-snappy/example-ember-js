# Ember.js + Vite + QUnit + Get Snappy Example

Demonstrates visual regression testing of an Ember.js (Octane + `@embroider/vite`) application using QUnit, Testem, and `@get-snappy/snappy-ember-client`.

## Highlights

- `snap(assert)` automatic test-name capture in Ember QUnit acceptance tests
- Responsive mobile viewport capture with element `scope`
- Vite dev build (`dist/`) served directly via `local_dist_dir: "dist"`

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```

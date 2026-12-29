const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(require("node:path").join(__dirname, "../core/save.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window, Date, JSON, Number, Math, TypeError });
const save = window.AirlineSave;

test("round-trips a valid game state", () => {
  const state = {company:"Northstar Air",day:12,cash:123456,revenue:900,expenses:400,lifetimeRevenue:9000,lifetimeExpenses:4000,reputation:72,passengers:35,aircraft:[],routes:[]};
  const restored = save.decode(save.encode(state));
  assert.equal(restored.company, state.company);
  assert.equal(restored.day, state.day);
  assert.equal(restored.cash, state.cash);
  assert.equal(restored.reputation, state.reputation);
  assert.equal(restored.passengers, state.passengers);
});

test("loads the original unversioned prototype save", () => {
  const old = {company:"Legacy Air",day:4,cash:2500000,reputation:55,aircraft:[],routes:[]};
  const result = save.decode(JSON.stringify(old));
  assert.equal(result.company, "Legacy Air");
  assert.equal(result.day, 4);
  assert.equal(result.lifetimeRevenue, 0);
});

test("rejects malformed and unsupported saves", () => {
  assert.equal(save.decode("{bad json"), null);
  assert.equal(save.decode(JSON.stringify({version:99,state:{}})), null);
  assert.equal(save.decode("null"), null);
});

test("clamps unsafe values and removes malformed records", () => {
  const result = save.decode(JSON.stringify({company:"<script>",day:-8,reputation:500,aircraft:[null,{name:"Test",seats:-4}],routes:[{from:"A",to:"A"},{from:"B",to:"C"}]}));
  assert.equal(result.day, 1);
  assert.equal(result.reputation, 100);
  assert.equal(result.aircraft.length, 1);
  assert.equal(result.aircraft[0].seats, 1);
  assert.equal(result.routes.length, 1);
});

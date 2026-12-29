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

test("preserves new-game region, settings and custom starting resources", () => {
  const state = {
    company:"Regional Wings",cash:12500000,aircraft:[],routes:[],
    region:"asia-pacific",
    gameSettings:{difficulty:"hard",startingYear:1980,economy:"volatile",competitors:"many",progression:"challenging",simulationSpeed:"fast",randomEvents:true},
    startingResources:{aircraft:2,routes:4,facilities:1}
  };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.region,"asia-pacific");
  assert.equal(restored.gameSettings.startingYear,1980);
  assert.equal(restored.gameSettings.randomEvents,true);
  assert.deepEqual(JSON.parse(JSON.stringify(restored.startingResources)),{aircraft:2,routes:4,facilities:1});
});

test("preserves leased aircraft and cabin configuration", () => {
  const state = {
    company:"Fleet Test",aircraft:[{
      id:42,manufacturer:"AeroVanta",name:"AV-70",type:"Regional turboprop",
      seats:70,range:1600,cost:24500000,run:1700,status:"Available",
      acquisitionType:"leased",leaseMonthly:125000,
      cabin:{economy:60,premiumEconomy:6,business:4,first:0}
    }],routes:[]
  };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.aircraft[0].manufacturer,"AeroVanta");
  assert.equal(restored.aircraft[0].acquisitionType,"leased");
  assert.equal(restored.aircraft[0].leaseMonthly,125000);
  assert.equal(restored.aircraft[0].cabin.premiumEconomy,6);
});

test("preserves cabin layout and validates interior colours", () => {
  const restored = save.decode(save.encode({
    aircraft:[{name:"AV-70",seats:70,cabin:{economy:50,premiumEconomy:10,business:10,first:0,layout:"premium",cabinColour:"#ddeeff",seatColour:"#123456"}}],
    routes:[]
  }));
  assert.equal(restored.aircraft[0].cabin.layout,"premium");
  assert.equal(restored.aircraft[0].cabin.cabinColour,"#ddeeff");
  assert.equal(restored.aircraft[0].cabin.seatColour,"#123456");
});

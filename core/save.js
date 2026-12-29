(function(global){
  "use strict";
  const KEY_VERSION=1;
  const defaults={company:"Airline Company",day:1,cash:5000000,revenue:0,expenses:0,lifetimeRevenue:0,lifetimeExpenses:0,reputation:50,passengers:0,aircraft:[],routes:[],region:"europe",gameSettings:{difficulty:"normal",startingYear:2026,economy:"standard",competitors:"normal",progression:"standard",simulationSpeed:"normal",randomEvents:false},startingResources:{aircraft:0,routes:0,facilities:0}};
  const finite=(value,fallback,min=0)=>Number.isFinite(Number(value))?Math.max(min,Number(value)):fallback;
  const choice=(value,allowed,fallback)=>allowed.includes(value)?value:fallback;
  function cleanText(value,fallback,max=80){return typeof value==="string"?value.trim().slice(0,max):fallback}
  function cleanAircraft(list){
    if(!Array.isArray(list))return [];
    return list.filter(a=>a&&typeof a==="object").slice(0,500).map((a,i)=>({
      id:finite(a.id,i+1,0),name:cleanText(a.name,"Unknown aircraft",80),
      type:cleanText(a.type,"Aircraft",80),seats:finite(a.seats,0,1),
      range:finite(a.range,0),cost:finite(a.cost,0),run:finite(a.run,0),
      status:cleanText(a.status,"Available",30),
      manufacturer:cleanText(a.manufacturer,"Independent manufacturer",80),
      acquisitionType:choice(a.acquisitionType,["owned","leased"],"owned"),
      leaseMonthly:finite(a.leaseMonthly,0),
      cabin:(()=>{const c=a.cabin&&typeof a.cabin==="object"?a.cabin:{};return {economy:finite(c.economy,finite(a.seats,1,1),0),premiumEconomy:finite(c.premiumEconomy,0),business:finite(c.business,0),first:finite(c.first,0),layout:choice(c.layout,["standard","high-density","premium"],"standard"),cabinColour:/^#[0-9a-f]{6}$/i.test(c.cabinColour||"")?c.cabinColour:"#e8edf2",seatColour:/^#[0-9a-f]{6}$/i.test(c.seatColour||"")?c.seatColour:"#315b83"}})()
    }));
  }
  function cleanRoutes(list){
    if(!Array.isArray(list))return [];
    return list.filter(r=>r&&typeof r==="object").slice(0,1000).map(r=>({
      from:cleanText(r.from,"Unknown airport",100),to:cleanText(r.to,"Unknown airport",100),
      fare:finite(r.fare,0),frequency:finite(r.frequency,0),
      status:cleanText(r.status,"Scheduled",30)
    })).filter(r=>r.from!==r.to);
  }
  function validate(input){
    if(!input||typeof input!=="object"||Array.isArray(input))return null;
    const settings=input.gameSettings&&typeof input.gameSettings==="object"?input.gameSettings:{};
    const resources=input.startingResources&&typeof input.startingResources==="object"?input.startingResources:{};
    return {
      company:cleanText(input.company,defaults.company,32)||defaults.company,
      day:finite(input.day,1,1),cash:Number.isFinite(Number(input.cash))?Number(input.cash):defaults.cash,
      revenue:finite(input.revenue,0),expenses:finite(input.expenses,0),
      lifetimeRevenue:finite(input.lifetimeRevenue,0),lifetimeExpenses:finite(input.lifetimeExpenses,0),
      reputation:Math.min(100,finite(input.reputation,50)),passengers:finite(input.passengers,0),
      aircraft:cleanAircraft(input.aircraft),routes:cleanRoutes(input.routes),
      region:choice(input.region,["europe","north-america","south-america","asia-pacific","middle-east-africa"],defaults.region),
      gameSettings:{
        difficulty:choice(settings.difficulty,["easy","normal","hard","realistic"],"normal"),
        startingYear:Math.round(Math.min(2035,Math.max(1950,finite(settings.startingYear,2026,1950)))),
        economy:choice(settings.economy,["stable","standard","volatile"],"standard"),
        competitors:choice(settings.competitors,["none","few","normal","many"],"normal"),
        progression:choice(settings.progression,["relaxed","standard","challenging"],"standard"),
        simulationSpeed:choice(settings.simulationSpeed,["slow","normal","fast"],"normal"),
        randomEvents:settings.randomEvents===true
      },
      startingResources:{
        aircraft:Math.round(Math.min(10,finite(resources.aircraft,0))),
        routes:Math.round(Math.min(20,finite(resources.routes,0))),
        facilities:Math.round(Math.min(10,finite(resources.facilities,0)))
      }
    };
  }
  function encode(state){
    const clean=validate(state);
    if(!clean)throw new TypeError("Invalid game state");
    return JSON.stringify({version:KEY_VERSION,savedAt:new Date().toISOString(),state:clean});
  }
  function decode(raw){
    if(!raw)return null;
    let parsed;try{parsed=JSON.parse(raw)}catch(_){return null}
    // Version 0 was the original prototype's unwrapped localStorage object.
    if(parsed&&parsed.version===undefined)return validate(parsed);
    if(!parsed||parsed.version!==KEY_VERSION)return null;
    return validate(parsed.state);
  }
  global.AirlineSave={version:KEY_VERSION,encode,decode};
})(window);

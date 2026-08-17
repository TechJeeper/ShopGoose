const LORE = {
  stages: [
    { id: "gosling", minGrind: 0, label: "GOSLING", blurb: "Fluffy, loud, already in the way." },
    { id: "shop", minGrind: 90, label: "SHOP GOOSE", blurb: "As big a part of the shop as everyone else." },
    { id: "fancy", minGrind: 240, label: "FANCY GOOSE", blurb: "Always in style, wearing his flashy chain." },
    { id: "lead", minGrind: 480, label: "LEAD GOOSE", blurb: "Gets in the way, honking around, running the bay." },
    { id: "legend", minGrind: 820, label: "SENT & BENT LEGEND", blurb: "He's getting real big. The flock answers to him now." }
  ],

  feeds: [
    "Pecked grass off the shop apron. Honk of approval.",
    "Stole a cold burrito off the welding table. Classic.",
    "Found spilled energy drink. Immediately more chaotic.",
    "Someone left sunflower seed. Goose left gratitude. Sort of.",
    "Ate something that might have been a cable boot. Probably fine.",
    "Snack acquired from the shock pile. Do not ask."
  ],

  honks: [
    "HONK. The whole bay heard that.",
    "A honk so clean it could be a Sent and Bent intro sting.",
    "Keyboard engineers in the comments: 'that's not how geese work.'",
    "Honk ricocheted off the monster chopper pipes.",
    "Shop Goose announced a meeting. Nobody was invited.",
    "The basket people heard that honk. They understood.",
    "That honk said 'I am not a plumber' with its whole chest."
  ],

  welds: [
    "Helped weld. Help is a strong word. Stood in the light.",
    "The welding cobot paused because a goose entered the envelope.",
    "Sparks flew. Goose collected one as a souvenir. Do not.",
    "Tacked a bead on the 3x3 trike while Goose supervised.",
    "Safety is third. Goose is first. The weld is somewhere in between.",
    "Shade 10, goose 11. You can still see the bead. Barely."
  ],

  naps: [
    "Napping under the welding table. Do not roll the cart.",
    "Dreaming about the Baja 500. Waking up still a goose.",
    "Out cold next to the flannel pile. Idaho winters hit different.",
    "Sleeping through a Sent and Bent recording. Producer goose."
  ],

  hoses: [
    "Hosed the bay. Chaos dropped. Goose is offended.",
    "Washed off grinding dust. Fancy chain still shining.",
    "Shop looks almost professional. Give it four minutes."
  ],

  chains: [
    "Flashy chain equipped. Always in style.",
    "Cuban link vs #35 gold drive chain. Goose chose fashion.",
    "Chain check complete. Keyboard engineers still mad."
  ],

  events: [
    { id: "keyboard", title: "Keyboard Engineer", text: "A comment appears: 'copy the Seaboy.' Goose honks it into the shock pile.", grind: 6, mood: 4, chaos: 3, egg: "keyboard" },
    { id: "barbie", title: "Barbie Jeep", text: "The pink jeep idles through the bay. Goose wants shotgun. Places you can't even walk.", grind: 8, mood: 10, chaos: 8, prop: "barbie", egg: "barbie" },
    { id: "cart", title: "World's Fastest Cart", text: "Shopping cart screams past. Goose files a noise complaint against itself.", grind: 10, mood: 6, chaos: 12, prop: "cart", egg: "cart" },
    { id: "chopper", title: "Monster Chopper", text: "First start energy. Pipes bark. Goose barks back. Sturgis would be proud.", grind: 12, mood: 8, chaos: 10, prop: "chopper", egg: "chopper" },
    { id: "sally", title: "Sally", text: "Sally waddles through, representing the flock. Newest members of the team.", grind: 7, mood: 14, chaos: 4, sally: true, egg: "sally" },
    { id: "podcast", title: "Sent and Bent", text: "Mics are hot. Shop Goose also has many things to say. Episode delayed 11 minutes.", grind: 5, mood: 8, chaos: 6, egg: "podcast" },
    { id: "baja", title: "Baja 500", text: "Baja talk in the bay. Goose trains by chasing the trike. Interval work.", grind: 11, energy: -8, mood: 10, egg: "baja" },
    { id: "storm", title: "Idaho Storm", text: "North Idaho weather rolls in. Goose refuses to storm-chase. Smartest one here.", grind: 4, energy: -6, chaos: 8, egg: "storm" },
    { id: "leno", title: "Jay Leno Cameo", text: "Somebody says Jay Leno. Goose practices a handshake. Beak is not ideal.", grind: 20, mood: 16, egg: "leno", rare: true },
    { id: "sturgis", title: "Sturgis", text: "Sturgis stickers peel in the heat of the egg shell. Goose wants a rally vest.", grind: 9, mood: 9, egg: "sturgis" },
    { id: "walk", title: "Can't Even Walk", text: "Crew points at terrain you can't even walk. Goose walks it anyway. Showoff.", grind: 8, energy: -10, mood: 12, egg: "walk" },
    { id: "dismount", title: "Quick Dismount", text: "Mini bike says no. Quick dismount. Goose awards a 9.6 from the judges' table.", grind: 6, chaos: 10, egg: "dismount" },
    { id: "tesla", title: "Off-Road Tesla", text: "Quiet EV, loud goose. The off-road Tesla did not ask for a supervisor.", grind: 8, chaos: 7, egg: "tesla" },
    { id: "jetboat", title: "Micro Jetboat", text: "World's fastest micro jetboat talk. Goose files for a life vest. In Idaho.", grind: 9, mood: 8, egg: "jetboat" },
    { id: "trike", title: "3x3 Monster Trike", text: "Three wheels, too much motor, one goose in the cockpit that does not fit.", grind: 10, chaos: 11, egg: "trike" },
    { id: "snow", title: "Snow Bike", text: "World's fastest snow bike. Goose prefers grass. Respectfully declines.", grind: 7, energy: -4, egg: "snow" },
    { id: "bigwheel", title: "Biggest Big Wheel", text: "World's biggest Big Wheel rolls by. Goose files a height complaint.", grind: 8, mood: 10, egg: "bigwheel" },
    { id: "arcdroid", title: "Welding Cobot", text: "The shop cobot waits. Goose sits in the teach-pendant chair. Union rules.", grind: 12, chaos: 5, egg: "arcdroid" },
    { id: "fire", title: "Shop Fire Dept", text: "Firetruck energy in the shop. Goose is volunteer chief. No training. All attitude.", grind: 6, chaos: 9, egg: "fire" },
    { id: "spirit", title: "Spirit Dogs", text: "Spirit dogs lore leaks in. Goose claims seniority. The dogs allow it. For now.", grind: 5, mood: 7, egg: "spirit" },
    { id: "shock", title: "Shock Pile", text: "The shock pile grew again. Goose nested on a coilover. Rate is too stiff.", grind: 4, chaos: 8, egg: "shock" },
    { id: "upside", title: "Upside Down Hat", text: "Hat is upside down on purpose. Goose stands right-side up, which feels wrong.", grind: 5, mood: 6, egg: "upside" },
    { id: "humvee", title: "Extr-a-Sketch", text: "Humvee edition sketches itself across the floor. Goose signs the print.", grind: 7, egg: "humvee" },
    { id: "notplumber", title: "Not Plumbers", text: "Idaho still wants them insured as plumbers. Goose is licensed in honk only.", grind: 6, mood: 8, egg: "notplumber" },
    { id: "safety", title: "Safety Third", text: "Sometimes safety is not first. Or third. Goose is the PPE. This is a problem.", grind: 3, chaos: 12, egg: "safety" },
    { id: "realbig", title: "He's Getting Real Big", text: "Sent and Bent notes: Shop Goose is getting real big. The crate was a liar.", grind: 9, mood: 10, egg: "realbig" },
    { id: "basket", title: "The Basket People", text: "They showed up again. Nobody agreed on why. Too many baskets. Goose honked in solidarity and stole one.", grind: 7, mood: 12, chaos: 11, egg: "basket" }
  ],

  stickers: {
    shop: "A couple of buds building crazy contraptions in a small Idaho garage. Still not plumbers.",
    walk: "Places you can't even walk. That's the test track. Goose already walked it.",
    sent: "Sent and Bent: behind the scenes, bad ideas, and a goose with many things to say.",
    goose: "No one can deny Shop Goose is as big a part of the shop as everyone else.",
    idaho: "North Idaho. Four seasons. Woods. Sparks. Honks. Perfect shop weather.",
    stupid: "Stupidity, as a service. Horsepower addicts welcome. Keyboard engineers may comment."
  },

  speeches: [
    "HONK",
    "NOT A PLUMBER",
    "SAFETY 3RD",
    "SENT & BENT",
    "CHAIN CHECK",
    "SEND IT",
    "WHERE'S SALLY",
    "BASKET GANG",
    "FULL SEND"
  ],

  runaway: [
    "Shop Goose wandered into places you can't even walk.",
    "Last seen chasing the shopping cart toward the trees.",
    "Went feral in North Idaho. The flock left a forwarding honk.",
    "Too much chaos, not enough burrito. Goose clocked out."
  ],

  codex: [
    { id: "keyboard", name: "Keyboard Engineers", hint: "They will appear. They always do." },
    { id: "barbie", name: "Barbie Jeep", hint: "Pink, capable, unreasonably fast." },
    { id: "cart", name: "World's Fastest Cart", hint: "Grocery duty, drag radial." },
    { id: "chopper", name: "Monster Chopper", hint: "Pipes, Sturgis, poor decisions." },
    { id: "sally", name: "Sally", hint: "Newest member of the flock." },
    { id: "podcast", name: "Sent and Bent", hint: "Goose has many things to say." },
    { id: "baja", name: "Baja 500", hint: "Interval training, goose edition." },
    { id: "storm", name: "Storm Chase Decline", hint: "Idaho weather does not negotiate." },
    { id: "leno", name: "Jay Leno", hint: "Rare garage energy." },
    { id: "sturgis", name: "Sturgis", hint: "Rally week lives on the egg shell." },
    { id: "walk", name: "Can't Even Walk", hint: "If you can't walk it, drive it." },
    { id: "dismount", name: "Quick Dismount", hint: "The bike decides, you leave." },
    { id: "tesla", name: "Off-Road Tesla", hint: "Silent until the goose." },
    { id: "jetboat", name: "Micro Jetboat", hint: "World's fastest, still a puddle toy." },
    { id: "trike", name: "3x3 Monster Trike", hint: "Three wheels of yes." },
    { id: "snow", name: "Snow Bike", hint: "Fastest, coldest, goosiest." },
    { id: "bigwheel", name: "Biggest Big Wheel", hint: "Childhood, scaled incorrectly." },
    { id: "arcdroid", name: "Welding Cobot", hint: "Cobot meets cob-goose." },
    { id: "fire", name: "Fire Department", hint: "Volunteer chief. Unqualified." },
    { id: "spirit", name: "Spirit Dogs", hint: "Seniority dispute in the bay." },
    { id: "shock", name: "Shock Pile", hint: "A nest with a spring rate." },
    { id: "upside", name: "Upside Down Hat", hint: "Hat orientation is a lifestyle." },
    { id: "humvee", name: "Extr-a-Sketch", hint: "Humvee edition, signed in beak." },
    { id: "notplumber", name: "Not Plumbers", hint: "The state of Idaho disagrees." },
    { id: "safety", name: "Safety Third", hint: "PPE is a goose. That's illegal." },
    { id: "realbig", name: "Getting Real Big", hint: "Sent and Bent #79 energy." },
    { id: "basket", name: "The Basket People", hint: "Don't ask about the baskets. Just don't." },
    { id: "konami", name: "Leno Garage Shade", hint: "Up up down down..." },
    { id: "ke-mode", name: "Keyboard Engineer Mode", hint: "Shift-click the C button." },
    { id: "honkcode", name: "HONK Code", hint: "Type it. You know it." },
    { id: "chain5", name: "Always In Style", hint: "The chain wants attention." }
  ]
};

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function stageFor(grind) {
  let current = LORE.stages[0];
  for (const stage of LORE.stages) {
    if (grind >= stage.minGrind) current = stage;
  }
  return current;
}

// quipclash-prompts.js
// Large prompt bank for QuipClash (Quiplash-style head-to-head comedy game)
// Designed so groups of 3-12+ players can play for hours without repeats.

(function () {
  const PROMPTS = [
    // --- EVERYDAY & AWKWARD ---
    "The worst thing to hear right before a rollercoaster drops",
    "A terrible slogan for a local dentist",
    "What squirrels are actually plotting in your backyard",
    "The real reason your Wi-Fi drops right when you need it",
    "An unhelpful tip you'd find in a survival manual",
    "The worst flavor for a brand-new energy drink",
    "What your dog is thinking when it stares at a blank wall",
    "A rejected theme for a high school prom",
    "The most suspicious item to buy at 2 AM with a shovel",
    "What actually happens to the left sock in the dryer",
    "The worst thing to accidentally yell during a quiet wedding",
    "A terrible name for a cruise ship",
    "What the check engine light is really trying to say",
    "The worst possible prize inside a cereal box",
    "A rejected feature for the next smartphone",
    "What ghosts complain about at ghost meetings",
    "The worst thing to put in a time capsule",
    "A bad name for a hair salon",
    "What clouds talk about when they bump into each other",
    "The worst gift to bring to a white elephant exchange",
    "A terrible name for a neighborhood watch group",
    "What the automated voice at self-checkout is really thinking",
    "The worst thing to say during a job interview",
    "A rejected Olympic sport",
    "What pigeons are saying when they stare at your fries",
    "The worst scent for a luxury candle",
    "A terrible name for a daycare",
    "What the GPS is thinking when it says 'recalculating'",
    "The worst thing to find floating in your soup",
    "A rejected superhero name whose power is just mildly annoying",
    "What a lawnmower yells at a rock",
    "The worst thing to write in a yearbook",
    "A terrible name for a parachute company",
    "What the backseat of a minivan smells like after a road trip",
    "The worst topping combination for a pizza",
    "A rejected name for a band made up of dads",
    "What a shopping cart with a squeaky wheel is saying",
    "The worst place to realize you forgot your wallet",
    "A terrible name for a moving company",
    "What aliens actually say when they see Earth",

    // --- POP CULTURE, FOOD & LIFE ---
    "The secret ingredient that actually ruins a potluck",
    "A rejected movie title for a shark attack film",
    "What fast-food workers actually name the drive-thru regulars",
    "The worst thing to hear from a pilot right before takeoff",
    "A terrible name for a gym",
    "What the ice cream machine at McDonald's is actually doing when it's 'broken'",
    "The worst advice a fortune cookie could ever give you",
    "A rejected ride name at a sketchy county fair",
    "What traffic cones talk about all night",
    "The worst thing to hear from your barber",
    "A terrible name for a plumbing business",
    "What your microwave thinks when you put a spoon inside",
    "The worst possible flavor of toothpaste",
    "A rejected slogan for a mattress store",
    "What a fish thinks when it sees a shiny plastic lure",
    "The worst thing to yell while bowling",
    "A terrible name for a nursing home",
    "What the smoke detector is really mad about at 3 AM",
    "The worst thing to put on a bumper sticker",
    "A rejected character from a kid's cartoon",
    "What a cactus wishes it could do",
    "The worst thing to bring to a first date",
    "A terrible name for a bakery",
    "What the car behind you at a green light is actually yelling",
    "The worst possible ringtone to go off in a meeting",
    "A rejected flavor for a holiday soda",
    "What a Roomba says when it eats a shoelace",
    "The worst thing to say right after someone hands you a baby",
    "A terrible name for a tow truck company",
    "What snowmen worry about in March",

    // --- LOCAL / ROAD TRIP / SPORTS FLAVOR ---
    "The real reason there is always construction on I-80",
    "A rejected mascot idea for a minor league baseball team",
    "What happens if you eat too many Sheetz mozzarella sticks at once",
    "The worst halftime show performance imaginable",
    "A terrible name for a fantasy football team",
    "What the referee is actually looking at when they miss an obvious call",
    "The worst thing to forget on a camping trip",
    "A terrible excuse for being late to work on a Monday",
    "What Bigfoot actually orders at a drive-thru",
    "The worst thing to hear over the PA system at a stadium",
    "A rejected rule for backyard football",
    "What deer are actually thinking when they stare at headlights",
    "The worst souvenir to bring back from vacation",
    "A terrible name for a bait and tackle shop",
    "What the GPS really wants to tell you when you ignore a turn",
    "The worst thing to step on barefoot in the dark",
    "A rejected topping for a tailgate burger",
    "What a kayak thinks when you tip it in knee-deep water",
    "The worst thing to say to a neighbor borrowing your tools",
    "A terrible name for a winter snowplow",

    // --- FILL-IN-THE-BLANK QUIPS ---
    "If animals could talk, _____ would definitely be the rudest.",
    "The new rule at family dinner is: no _____ allowed at the table.",
    "Scientists just discovered a planet made entirely of _____.",
    "My secret talent is _____ while completely asleep.",
    "You know you're officially an adult when you get excited about _____.",
    "The most terrifying two-word text you can receive is '_____'.",
    "If I had a million dollars, the first dumb thing I'd buy is _____.",
    "Never trust a person who voluntarily eats _____.",
    "The title of my autobiography will be: '_____'.",
    "In the future, all money will be replaced with _____."
  ];

  function getUniquePrompts(count, usedIds = [], customList = []) {
    const used = new Set(usedIds || []);
    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const all = [
      ...(customList || []).map((t, i) => ({ id: `cust_${i}_${t.slice(0, 12)}`, text: String(t).trim() })),
      ...PROMPTS.map((t, i) => ({ id: `q_${i}`, text: t }))
    ].filter((x) => x.text);

    const avail = shuffle(all).filter((p) => !used.has(p.id));
    const pool = avail.length >= count ? avail : shuffle(all);
    return pool.slice(0, count);
  }

  window.QUIPCLASH_PROMPTS = {
    PROMPTS,
    totalCount: PROMPTS.length,
    getUniquePrompts
  };
})();

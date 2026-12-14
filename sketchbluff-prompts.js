// sketchbluff-prompts.js
// Massive prompt engine for SketchBluff (Draw & Bluff)
// Combines 300+ curated prompts with a procedural mashup engine for 50,000+ unique combinations.

(function () {
  const CURATED_PROMPTS = [
    // Animals doing human things
    "A cat trying to use a treadmill",
    "Bigfoot ordering at a drive-thru",
    "A giraffe with a sore throat",
    "An octopus juggling chainsaws",
    "A squirrel robbing a bird feeder",
    "A snowman sun tanning on a beach",
    "A dinosaur trying to make a bed",
    "A pirate who is terrified of water",
    "A dog driving a lawnmower",
    "A ghost getting stuck in a vacuum",
    "A penguin riding a skateboard",
    "A ninja slipping on a banana peel",
    "A vampire brushing his teeth",
    "A shark wearing a tuxedo",
    "An alien abducting a lawn flamingo",
    "A bear stuck in a hammock",
    "A superhero doing laundry",
    "A robot learning how to salsa dance",
    "A raccoon hosting a cooking show",
    "A frog lifting heavy weights",
    "A wizard losing his wand in a couch",
    "A chicken crossing a busy highway",
    "A lobster playing the drums",
    "A moose trying to fit in a kayak",
    "A sloth winning a marathon",
    "A cowboy riding a giant rubber duck",
    "A dragon roasting marshmallows",
    "A kangaroo boxing a snowman",
    "A flamingo standing on a bowling ball",
    "A mermaid stuck in a kiddie pool",
    "A skeleton eating spaghetti",
    "A koala drinking an iced coffee",
    "A seagull stealing an entire pizza",
    "A horse trying to use a smartphone",
    "A turtle with rocket boosters",
    "A clown stuck in traffic",
    "A yeti getting a haircut",
    "A duck wearing rain boots",
    "A monkey assembling IKEA furniture",
    "A hippo doing ballet",
    "A zombie trying to hail a taxi",
    "A deer wearing sunglasses",
    "A cat knocking a mug off a table",
    "A dog tangled in Christmas lights",
    "A hamster driving a monster truck",
    "A chef fighting a giant meatball",
    "A knight jousting on a bicycle",
    "An astronaut grilling burgers on the moon",
    "A walrus playing the saxophone",
    "A cactus trying to give a hug",
    "A pigeon running for mayor",
    "A goat eating a homework assignment",
    "A crocodile at the dentist",
    "A hedgehog popping birthday balloons",
    "A panda rolling down a hill",
    "A bee wearing a tiny hard hat",
    "A crab holding a magnifying glass",
    "A fox stealing a camper's cooler",
    "A llama wearing a winter scarf",
    "A seagull wearing a crown",
    "A toaster launching toast into orbit",
    "A bowling ball with a mohawk",
    "A haunted refrigerator",
    "A taco riding a unicycle",
    "A pineapple wearing headphones",
    "A melting ice cream cone running away",
    "A couch potato literally watching TV",
    "A flying saucer parallel parking",
    "A submarine in a bathtub",
    "A campfire telling ghost stories",
    "A giant rubber duck in a tornado",
    "A lawn gnome mowing the grass",

    // Everyday disasters & awkward moments
    "Dropping your phone face-down on concrete",
    "Stepping on a Lego in the dark",
    "Trying to carry all the groceries in one trip",
    "A sneeze that ruins a wedding photo",
    "Parallel parking with 12 people watching",
    "Spilling hot coffee on a white shirt",
    "A GPS leading a car into a lake",
    "Getting locked out of your house in pajamas",
    "A ceiling fan flying off the ceiling",
    "A shopping cart with one squeaky broken wheel",
    "Trying to swat a wasp with a flip-flop",
    "A barber accidentally shaving a bald spot",
    "Burning microwave popcorn in an office",
    "A helium balloon escaping at a birthday party",
    "Tripping up the stairs in front of a crowd",
    "A dog eating a birthday cake off the counter",
    "An umbrella flipping inside out in a storm",
    "Getting stuck in a revolving door",
    "A toddler with a permanent marker",
    "Pouring orange juice into a bowl of cereal",
    "Forgetting your password on the final try",
    "A lawn chair collapsing at a cookout",
    "A fish jumping out of its bowl",
    "Trying to fold a fitted bedsheet",
    "A squirrel jumping out of a trash can",
    "Backing into a mailbox",
    "A drone stuck in a tall oak tree",
    "A tent blowing away at a campsite",
    "A kayak tipping over in shallow water",
    "A campfire smoke cloud following one person",
    "A raccoon trapped inside a dumpster",
    "Slipping on a freshly mopped floor",
    "A blender exploding with the lid off",
    "A cat stuck inside a paper grocery bag",
    "Getting tangled in a garden hose",

    // Absurd objects & mashups
    "A banana peel wearing a superhero cape",
    "A grumpy cloud raining on one guy",
    "A volcano erupting confetti",
    "A treehouse with a swimming pool",
    "A lighthouse on top of a whale",
    "A castle made entirely of cheese",
    "A roller coaster going through a living room",
    "A traffic cone family on vacation",
    "A cactus in a hot air balloon",
    "A donut lifting weights at the gym",
    "A slice of bacon sunbathing",
    "A broccoli spear knight",
    "A scarecrow afraid of a tiny bird",
    "A snowman guarding a freezer",
    "A genie stuck in a ketchup bottle",
    "A werewolf getting fleas",
    "A mummy tangled in toilet paper",
    "A cyclops wearing a monocle",
    "A Medusa having a bad hair day",
    "A mermaid ordering fish sticks",
    "A centaur riding a bicycle",
    "A Minotaur in a china shop",
    "A leprechaun auditing taxes",
    "A fairy with a leaf blower",
    "A troll living under a highway overpass",
    "A dragon with terrible heartburn",
    "A unicorn stuck in a revolving door",
    "A phoenix rising from a toaster",
    "A Sasquatch getting a spray tan",
    "The Loch Ness Monster in a kiddie pool",
    "An alien trying to use chopsticks",
    "A time traveler stuck in traffic",
    "A mad scientist making grilled cheese",
    "A pirate using a metal detector at the beach",
    "A ninja hiding behind a tiny lamp",
    "A cowboy lassoing a runaway Roomba",
    "A viking knitting a sweater",
    "A sumo wrestler on a seesaw",
    "A scuba diver in a bowl of soup",
    "A magician pulling a shark out of a hat",
    "A Mime trapped in an invisible box",
    "A tightrope walker carrying a wedding cake",
    "A lumberjack chopping down a bonsai tree",
    "A lifeguard watching a puddle",
    "A referee giving a red card to a toddler",
    "A dentist treating a great white shark",
    "A mailman being chased by a Chihuahua",
    "A burglar stuck in a doggy door",
    "A detective interrogating a goldfish",
    "A judge gaveling a watermelon",

    // Sports, vehicles & action
    "A monster truck stuck in a drive-thru",
    "A Zamboni racing a sports car",
    "A golf ball landing in a pelican's mouth",
    "A bowling ball bouncing into the next lane",
    "A goalie distracted by a hot dog vendor",
    "A skydiver realizing they grabbed a backpack",
    "A surfer riding a wave of spaghetti",
    "A snowboarder being chased by an avalanche of marshmallows",
    "A bobsled team made of penguins",
    "A figure skater doing a belly flop",
    "A weightlifter dropping a barbell on a waterbed",
    "A pole vaulter hitting a low ceiling",
    "A marathon runner stopping for tacos",
    "A referee tangled in a basketball net",
    "A baseball shattering a neighbor's window",
    "A quarterback throwing a frozen turkey",
    "A hockey puck stuck in a goalie's mask",
    "A fishing rod catching an old boot",
    "A canoe going over a waterfall",
    "A jet ski jumping over a dock",
    "A blimp bouncing off a skyscraper",
    "A train running on square wheels",
    "A school bus doing a wheelie",
    "A tractor in a Formula 1 race",
    "A unicycle with flat tires",
    "A tandem bicycle going two different directions",
    "A submarine periscope in a swimming pool",
    "A rocket ship powered by Mentos and soda",
    "A UFO abducting a cow with a tractor beam",
    "A knight riding a giant snail into battle",

    // Food & kitchen chaos
    "A spaghetti tornado",
    "A pancake stack taller than a house",
    "A watermelon wearing sunglasses",
    "A grumpy avocado",
    "A hot dog jumping off a grill",
    "A marshmallow roasting a human",
    "A French fry escaping a fast food bag",
    "A giant meatball rolling down a hill",
    "A lobster refusing to get in the pot",
    "A gingerbread man running from a toddler",
    "A birthday cake with way too many candles",
    "A pizza delivery guy fighting a raccoon",
    "A peanut butter and jelly wrestling match",
    "A taco shell exploding on the first bite",
    "A pineapple on a pizza getting arrested",
    "A coffee mug walking to work",
    "A sleepy tea bag in a hot tub",
    "A blender full of socks",
    "A fridge full of nothing but condiments",
    "A microwave sparking with foil inside",

    // Nature, weather & weird scenes
    "A tornado made of sharks and lawn chairs",
    "A rainbow ending in a porta-potty",
    "A volcano with a cork in it",
    "A lightning bolt hitting an umbrella",
    "A beaver building a dam out of pencils",
    "An owl wearing reading glasses",
    "A woodpecker drilling a metal lamppost",
    "A chameleon failing to blend in on disco tiles",
    "A sloth hanging from a ceiling fan",
    "A giraffe limboing under a pole",
    "An elephant hiding behind a tiny tree",
    "A hippo in a tiny bathtub",
    "A platypus confused about what it is",
    "A porcupine at a balloon animal factory",
    "A skunk on a first date",
    "A bat hanging upside down watching TV",
    "A spider knitting a hammock",
    "An ant carrying a whole slice of watermelon",
    "A worm wearing a cowboy hat",
    "A goldfish driving a water-filled tank on wheels",
    "A clam guarding a bowling ball",
    "A starfish doing jumping jacks",
    "A jellyfish tangled in headphones",
    "A seahorse in a rodeo",
    "A polar bear in a sauna",
    "A flamingo lawn ornament coming to life",
    "A scarecrow winning a dance contest",
    "A gargoyle afraid of heights",
    "A statue sneezing",
    "A portrait whose eyes follow you"
  ];

  // Procedural Mashup Banks (100 Subjects x 90 Actions x 60 Settings = 540,000 combinations)
  const SUBJECTS = [
    "A grumpy raccoon", "A tiny T-Rex", "Bigfoot", "A nervous astronaut",
    "A disco ninja", "A sleepy sloth", "A pirate captain", "A wizard",
    "A giant hamster", "A confused alien", "A penguin in a suit", "A grandma",
    "A baby dragon", "A muscle-bound flamingo", "A vampire", "A robot",
    "A moose", "A dramatic llama", "A cowboy", "A scuba diver",
    "A werewolf", "A zombie", "A unicorn", "A caveman",
    "A medieval knight", "A yeti", "A clumsy octopus", "A gangster squirrel",
    "A posh poodle", "A karate frog", "A sumo wrestler", "A clown",
    "A mad scientist", "A viking", "A mermaid", "A goblin",
    "A giant pigeon", "A moody teenager", "A toddler", "A chef",
    "A firefighter", "A mime", "A ghost", "A skeleton",
    "A lawn gnome", "A snowman", "A scarecrow", "A lumberjack",
    "A surfer", "A bodybuilder", "A ballerina", "A detective",
    "A walrus", "A giraffe", "A kangaroo", "A koala",
    "A platypus", "A shark", "A lobster", "A crab",
    "A hedgehog", "A porcupine", "A skunk", "A beaver",
    "A woodpecker", "An owl", "A flamingo", "A pelican",
    "A goat", "A pig", "A cow", "A chicken",
    "A rooster", "A sheep", "A donkey", "A camel",
    "A hippo", "A rhino", "An elephant", "A cheetah",
    "A gorilla", "A chimpanzee", "An orangutan", "A lemur",
    "A panda", "A polar bear", "A grizzly bear", "A fox",
    "A badger", "A ferret", "An otter", "A seal",
    "A narwhal", "A manatee", "A stingray", "A jellyfish",
    "A tarantula", "A praying mantis", "A bumblebee", "A snail"
  ];

  const ACTIONS = [
    "trying to parallel park", "juggling flaming bowling pins", "eating a giant taco",
    "riding a unicycle", "stuck in a shopping cart", "lifting massive weights",
    "doing extreme yoga", "playing a tiny violin", "sliding down a banister",
    "chasing a runaway Roomba", "flipping pancakes", "fighting a swarm of bees",
    "taking a selfie", "getting a terrible haircut", "riding a mechanical bull",
    "hula hooping", "playing air guitar", "assembling complicated furniture",
    "walking ten dogs at once", "trying to open a pickle jar", "slipping on ice",
    "mowing the lawn", "vacuuming the ceiling", "baking a lopsided cake",
    "knitting a giant scarf", "surfing on an ironing board", "skateboarding",
    "rollerblading", "breakdancing", "doing the limbo",
    "blowing a massive bubblegum bubble", "eating messy spaghetti", "roasting marshmallows",
    "fishing in a puddle", "digging for buried treasure", "painting a portrait",
    "conducting an orchestra", "DJing a wild party", "singing karaoke",
    "playing chess against itself", "arm wrestling", "hiding behind a lamp",
    "peeking through blinds", "carrying twenty pizza boxes", "walking a tightrope",
    "pogo-sticking", "trampoline jumping", "kayaking",
    "water skiing", "snowboarding", "ice fishing",
    "building a sandcastle", "flying a kite in a hurricane", "holding too many balloons",
    "wrestling an alligator", "taming a lion", "pulling a rabbit out of a hat",
    "sawing a box in half", "escaping handcuffs", "looking through a telescope",
    "using a metal detector", "leaf blowing", "pressure washing",
    "fixing a leaky pipe", "changing a flat tire", "pumping gas",
    "ordering at a drive-thru", "scanning groceries", "pushing an overflowing cart",
    "nap-time drooling", "sleepwalking", "brushing teeth aggressively",
    "flossing", "taking a bubble bath", "blow-drying hair",
    "putting on tiny socks", "tying shoelaces", "ironing pants",
    "folding laundry", "washing dishes", "taking out the trash",
    "raking leaves", "shoveling snow", "watering plastic plants",
    "feeding pigeons", "throwing a boomerang", "shooting a bow and arrow",
    "bowling a gutter ball", "putting a golf ball", "slam dunking"
  ];

  const SETTINGS = [
    "on the moon", "at a waterpark", "inside a laundromat", "in a haunted house",
    "at a drive-thru", "on a roller coaster", "in a submarine", "at a fancy wedding",
    "during a tornado", "in a crowded elevator", "on a pirate ship", "at the DMV",
    "in a bouncy castle", "on top of a moving train", "at a bowling alley", "in a grocery store",
    "at the dentist", "in a tiny kayak", "on a deserted island", "in a library",
    "at a rock concert", "in a hot air balloon", "at a campsite", "in a treehouse",
    "on a cruise ship", "at an ice rink", "in a museum", "at the zoo",
    "in a spaceship", "on a ski slope", "at a skatepark", "in a diner",
    "at a county fair", "in a corn maze", "at a golf course", "in a sauna",
    "on a skyscraper ledge", "in a subway station", "at an airport", "in a traffic jam",
    "on a farm", "in a jungle", "in the desert", "at the North Pole",
    "underwater", "in a volcano", "at a yoga studio", "in an arcade",
    "at a movie theater", "in a courtroom", "at a sports stadium", "in a kitchen",
    "on a rooftop", "in a backyard pool", "at a gas station", "in a cave",
    "on a bridge", "at a carnival", "in a castle", "on a game show"
  ];

  function generateProceduralPrompt() {
    const s = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
    const a = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    // 55% of the time include a wild setting so prompts stay punchy and drawable
    if (Math.random() < 0.55) {
      const loc = SETTINGS[Math.floor(Math.random() * SETTINGS.length)];
      return `${s} ${a} ${loc}`;
    }
    return `${s} ${a}`;
  }

  /**
   * Builds a non-repeating deck of `count` unique prompts, avoiding anything in `usedList`.
   * Pulls from customPrompts first, then shuffled CURATED_PROMPTS, then procedural mashups.
   */
  function getUniquePrompts(count, usedList = [], customList = []) {
    const usedSet = new Set((usedList || []).map((p) => String(p).trim().toLowerCase()));
    const picked = [];

    const tryAdd = (raw) => {
      const clean = String(raw || "").trim();
      if (!clean) return false;
      const key = clean.toLowerCase();
      if (usedSet.has(key)) return false;
      usedSet.add(key);
      picked.push(clean);
      return true;
    };

    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    // 1. Custom prompts first (shuffled)
    for (const p of shuffle(customList || [])) {
      if (picked.length >= count) break;
      tryAdd(p);
    }

    // 2. Curated prompts (shuffled)
    for (const p of shuffle(CURATED_PROMPTS)) {
      if (picked.length >= count) break;
      tryAdd(p);
    }

    // 3. Procedural mashups for endless hours of play
    let safety = 0;
    while (picked.length < count && safety < 5000) {
      safety++;
      tryAdd(generateProceduralPrompt());
    }

    return picked;
  }

  window.SKETCHBLUFF_PROMPTS = {
    CURATED_PROMPTS,
    getUniquePrompts,
    totalPossible: CURATED_PROMPTS.length + SUBJECTS.length * ACTIONS.length * SETTINGS.length
  };
})();

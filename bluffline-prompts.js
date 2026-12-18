// bluffline-prompts.js
// Massive fill-in-the-blank trivia & lie-generation bank for BluffLine (Fibbage-style game)
// Designed so a group can play for hours across many sessions without seeing repeats.
// Each prompt has:
//   id: unique short id
//   cat: category label
//   q: question text with _____ blank
//   a: the real truth (short answer)
//   alts: acceptable alternate forms of the truth (to block accidental exact-truth bluffs)
//   decoys: believable fake answers used as House Decoys (for small groups or AFK protection)

(function () {
  const PROMPTS = [
    // --- WEIRD HISTORY & LAWS ---
    { id: "h01", cat: "History", q: "In 1932, Australia famously deployed soldiers with machine guns to fight a war against _____.", a: "Emus", alts: ["emu"], decoys: ["Kangaroos", "Rabbits", "Dingoes"] },
    { id: "h02", cat: "History", q: "In ancient Rome, wealthy people sometimes used _____ as a mouthwash to whiten their teeth.", a: "Urine", alts: ["pee"], decoys: ["Olive oil", "Crushed pearls", "Goat milk"] },
    { id: "h03", cat: "History", q: "Before becoming president, Abraham Lincoln was inducted into the National _____ Hall of Fame.", a: "Wrestling", alts: ["wrestler"], decoys: ["Chess", "Storytelling", "Splitting Rails"] },
    { id: "h04", cat: "History", q: "In 1904, the Olympic marathon winner actually got disqualified at first because he hitched a ride in a _____.", a: "Car", alts: ["automobile"], decoys: ["Horse carriage", "Rowboat", "Streetcar"] },
    { id: "h05", cat: "History", q: "Ketchup was originally sold in the 1830s as a medicine to cure _____.", a: "Indigestion", alts: ["upset stomach", "diarrhea"], decoys: ["Baldness", "Hiccups", "Toothaches"] },
    { id: "h06", cat: "History", q: "During the Victorian era, people rented _____ to decorate their gardens and look wealthy.", a: "Hermits", alts: ["ornamental hermits"], decoys: ["Flamingos", "Marble owls", "Dwarf ponies"] },
    { id: "h07", cat: "History", q: "The shortest war in recorded history, between Britain and Zanzibar in 1896, lasted about _____ minutes.", a: "38", alts: ["thirty eight", "thirty-eight"], decoys: ["12", "90", "55"] },
    { id: "h08", cat: "History", q: "In medieval Europe, animals like _____ were occasionally put on trial in real courts.", a: "Pigs", alts: ["pig"], decoys: ["Owls", "Deer", "Ravens"] },
    { id: "h09", cat: "History", q: "Napoleon Bonaparte was once forced to retreat after being attacked by a swarm of _____.", a: "Rabbits", alts: ["bunnies"], decoys: ["Bees", "Geese", "Badgers"] },
    { id: "h10", cat: "History", q: "The first product ever scanned with a barcode at a supermarket in 1974 was a pack of _____.", a: "Wrigley's gum", alts: ["gum", "chewing gum"], decoys: ["Bananas", "Campbell's soup", "Toilet paper"] },
    { id: "h11", cat: "History", q: "In 1967, the Prime Minister of Australia vanished forever after going for a _____.", a: "Swim", alts: ["swimming"], decoys: ["Flight", "Horseback ride", "Sailing trip"] },
    { id: "h12", cat: "History", q: "Before alarm clocks were common, 'knocker-uppers' in Britain woke workers by shooting _____ at their windows.", a: "Dried peas", alts: ["peas"], decoys: ["Pebbles", "Cork bullets", "Rubber balls"] },
    { id: "h13", cat: "History", q: "The ancient Greeks believed that _____ was a cure for a hangover if you wore it as a necklace.", a: "Parsley", alts: [], decoys: ["Garlic", "Laurel leaves", "Onions"] },
    { id: "h14", cat: "History", q: "In 1919, a massive storage tank burst in Boston, flooding the streets with 2.3 million gallons of _____.", a: "Molasses", alts: [], decoys: ["Maple syrup", "Beer", "Whale oil"] },
    { id: "h15", cat: "History", q: "Albert Einstein was once offered the job of _____ of Israel in 1952, which he politely declined.", a: "President", alts: [], decoys: ["Chief Rabbi", "Science Minister", "Ambassador"] },
    { id: "h16", cat: "History", q: "In the 18th century, pineapples were so expensive that people in England would _____ them for parties.", a: "Rent", alts: ["hire"], decoys: ["Insure", "Auction", "Lock in safes"] },
    { id: "h17", cat: "History", q: "The first person to survive going over Niagara Falls in a barrel in 1901 was a 63-year-old _____.", a: "Schoolteacher", alts: ["teacher"], decoys: ["Blacksmith", "Sailor", "Circus clown"] },
    { id: "h18", cat: "History", q: "In 1998, a town in Alaska elected a _____ named Stubbs as its honorary mayor.", a: "Cat", alts: ["kitten"], decoys: ["Moose", "Bald eagle", "Golden retriever"] },
    { id: "h19", cat: "History", q: "Cleopatra lived closer in time to the invention of the _____ than to the building of the Great Pyramid.", a: "iPhone", alts: ["pizza hut", "moon landing"], decoys: ["Printing press", "Telescope", "Steam engine"] },
    { id: "h20", cat: "History", q: "During World War I, the U.S. government asked citizens to stop calling sauerkraut sauerkraut and call it _____.", a: "Liberty cabbage", alts: [], decoys: ["Freedom slaw", "Patriot greens", "Victory kraut"] },

    // --- ANIMALS & NATURE ---
    { id: "a01", cat: "Animals", q: "Wombat poop is naturally shaped like a _____ so it doesn't roll away.", a: "Cube", alts: ["square"], decoys: ["Pyramid", "Star", "Flat disc"] },
    { id: "a02", cat: "Animals", q: "A group of flamingos is officially called a _____.", a: "Flamboyance", alts: [], decoys: ["Glitter", "Ballet", "Blush"] },
    { id: "a03", cat: "Animals", q: "Octopuses have three hearts and their blood is colored _____.", a: "Blue", alts: [], decoys: ["Green", "Purple", "Clear"] },
    { id: "a04", cat: "Animals", q: "Sea otters hold _____ while sleeping so they don't drift apart in the ocean.", a: "Hands", alts: ["paws"], decoys: ["Kelp", "Seaweed", "Rocks"] },
    { id: "a05", cat: "Animals", q: "A shrimp's heart is located in its _____.", a: "Head", alts: [], decoys: ["Tail", "Legs", "Stomach"] },
    { id: "a06", cat: "Animals", q: "Cows have _____ best friends and get stressed when separated from them.", a: "Best", alts: ["close"], decoys: ["Twin", "Night", "Guard"] },
    { id: "a07", cat: "Animals", q: "A sloth can hold its breath underwater longer than a _____.", a: "Dolphin", alts: [], decoys: ["Sea turtle", "Penguin", "Frog"] },
    { id: "a08", cat: "Animals", q: "Squirrels accidentally plant thousands of new trees every year because they forget where they buried their _____.", a: "Nuts", alts: ["acorns"], decoys: ["Seeds", "Pinecones", "Berries"] },
    { id: "a09", cat: "Animals", q: "A group of crows is called a _____.", a: "Murder", alts: [], decoys: ["Gloom", "Shadow", "Coven"] },
    { id: "a10", cat: "Animals", q: "Butterflies taste their food using their _____.", a: "Feet", alts: ["legs"], decoys: ["Antennae", "Wings", "Eyes"] },
    { id: "a11", cat: "Animals", q: "Polar bear fur isn't actually white—each hair is hollow and _____.", a: "Transparent", alts: ["clear"], decoys: ["Silver", "Pale blue", "Off-white"] },
    { id: "a12", cat: "Animals", q: "A group of pugs is officially known as a _____.", a: "Grumble", alts: [], decoys: ["Snort", "Waddle", "Bundle"] },
    { id: "a13", cat: "Animals", q: "Frogs don't need to drink water because they absorb it through their _____.", a: "Skin", alts: ["belly"], decoys: ["Tongue", "Eyes", "Toes"] },
    { id: "a14", cat: "Animals", q: "A giraffe's tongue can be up to _____ inches long and is dark purple.", a: "20", alts: ["twenty", "18", "21"], decoys: ["10", "32", "40"] },
    { id: "a15", cat: "Animals", q: "Cats have fewer toes on their _____ paws than on their front paws.", a: "Back", alts: ["hind", "rear"], decoys: ["Left", "Right", "Inner"] },
    { id: "a16", cat: "Animals", q: "A woodpecker's tongue actually wraps all the way around its _____ to protect its brain.", a: "Skull", alts: ["head"], decoys: ["Beak", "Neck", "Eyes"] },
    { id: "a17", cat: "Animals", q: "Koala fingerprints are so similar to _____ fingerprints that they can confuse crime scene investigators.", a: "Human", alts: ["people"], decoys: ["Chimpanzee", "Raccoon", "Bear"] },
    { id: "a18", cat: "Animals", q: "Penguins propose to their mates by presenting them with a smooth _____.", a: "Pebble", alts: ["rock", "stone"], decoys: ["Shell", "Feather", "Fish"] },
    { id: "a19", cat: "Animals", q: "Hippos secrete a reddish oily fluid that acts as a natural _____.", a: "Sunscreen", alts: ["sunblock"], decoys: ["Insect repellent", "Perfume", "Moisturizer"] },
    { id: "a20", cat: "Animals", q: "A single strand of spider silk is stronger than a strand of _____ of the same thickness.", a: "Steel", alts: [], decoys: ["Nylon", "Copper", "Kevlar"] },

    // --- SCIENCE & SPACE ---
    { id: "s01", cat: "Science", q: "On Saturn and Jupiter, scientists believe it can literally rain _____.", a: "Diamonds", alts: ["diamond"], decoys: ["Liquid gold", "Sulfur snow", "Glass shards"] },
    { id: "s02", cat: "Science", q: "Bananas are slightly _____ because they naturally contain potassium-40.", a: "Radioactive", alts: [], decoys: ["Magnetic", "Electric", "Bioluminescent"] },
    { id: "s03", cat: "Science", q: "Astronauts say outer space smells a lot like seared _____.", a: "Steak", alts: ["meat"], decoys: ["Popcorn", "Coffee", "Pine needles"] },
    { id: "s04", cat: "Science", q: "Honey is the only food that basically never _____ if sealed properly.", a: "Spoils", alts: ["expires", "goes bad"], decoys: ["Freezes", "Dissolves", "Caramelizes"] },
    { id: "s05", cat: "Science", q: "The average cumulus cloud weighs roughly the same as 100 _____.", a: "Elephants", alts: ["elephant"], decoys: ["School buses", "Blue whales", "SUVs"] },
    { id: "s06", cat: "Science", q: "A day on _____ is actually longer than its entire year.", a: "Venus", alts: [], decoys: ["Mercury", "Mars", "Neptune"] },
    { id: "s07", cat: "Science", q: "The human stomach produces a brand-new lining every _____ days so it doesn't digest itself.", a: "3 to 4", alts: ["3", "4", "three", "four"], decoys: ["14", "30", "7"] },
    { id: "s08", cat: "Science", q: "Sound travels roughly four times faster in _____ than it does in air.", a: "Water", alts: [], decoys: ["Space", "Sand", "Helium"] },
    { id: "s09", cat: "Science", q: "Hot water can sometimes freeze faster than cold water, a mystery called the _____ effect.", a: "Mpemba", alts: [], decoys: ["Kelvin", "Doppler", "Pascal"] },
    { id: "s10", cat: "Science", q: "The footprints left by astronauts on the Moon could stay there for millions of years because there is no _____.", a: "Wind", alts: ["air", "weather"], decoys: ["Gravity", "Sunlight", "Dust"] },
    { id: "s11", cat: "Science", q: "You can't hum while holding your _____ completely closed.", a: "Nose", alts: ["nostrils"], decoys: ["Ears", "Eyes", "Mouth"] },
    { id: "s12", cat: "Science", q: "The strongest muscle in the human body relative to its size is the _____.", a: "Jaw", alts: ["masseter"], decoys: ["Calf", "Bicep", "Heart"] },
    { id: "s13", cat: "Science", q: "A bolt of lightning is roughly _____ times hotter than the surface of the Sun.", a: "Five", alts: ["5"], decoys: ["Two", "Ten", "Twenty"] },
    { id: "s14", cat: "Science", q: "Botanically speaking, a _____ is a berry, even though a strawberry is not.", a: "Banana", alts: ["pumpkin", "watermelon"], decoys: ["Cherry", "Apple", "Peach"] },
    { id: "s15", cat: "Science", q: "Humans share roughly 60% of their DNA with _____.", a: "Bananas", alts: ["banana"], decoys: ["Mushrooms", "Jellyfish", "Oak trees"] },

    // --- POP CULTURE, MOVIES & TECH ---
    { id: "p01", cat: "Pop Culture", q: "The iconic green scrolling code in 'The Matrix' was actually scanned from a Japanese _____ book.", a: "Sushi", alts: ["recipe", "cookbook"], decoys: ["Origami", "Poetry", "Phone"] },
    { id: "p02", cat: "Pop Culture", q: "Before settling on Mario, Nintendo's famous mascot was originally named _____.", a: "Jumpman", alts: [], decoys: ["Plumber Joe", "Red Cap", "Luigi"] },
    { id: "p03", cat: "Pop Culture", q: "The plastic or metal tip at the end of a shoelace is officially called an _____.", a: "Aglet", alts: [], decoys: ["Aplet", "Ferrule", "Crimp"] },
    { id: "p04", cat: "Pop Culture", q: "The very first tweet ever sent by Jack Dorsey in 2006 said 'just setting up my _____'.", a: "twttr", alts: ["twitter"], decoys: ["profile", "account", "phone"] },
    { id: "p05", cat: "Pop Culture", q: "The inventor of the _____ can was buried in one after he passed away in 2008.", a: "Pringles", alts: ["pringle"], decoys: ["Campbell's soup", "Pepsi", "Play-Doh"] },
    { id: "p06", cat: "Pop Culture", q: "In 'Toy Story', Woody was originally going to be a _____ before Pixar made him a cowboy.", a: "Ventriloquist dummy", alts: ["dummy"], decoys: ["Robot", "Space ranger", "Pirate"] },
    { id: "p07", cat: "Pop Culture", q: "The dot over the lowercase letters 'i' and 'j' is officially called a _____.", a: "Tittle", alts: [], decoys: ["Pips", "Nib", "Glyph"] },
    { id: "p08", cat: "Pop Culture", q: "Google's very first company name in 1996 was _____.", a: "BackRub", alts: ["backrub"], decoys: ["WebScout", "PageRank", "SeekNet"] },
    { id: "p09", cat: "Pop Culture", q: "The classic 'Wi-Fi' name doesn't actually stand for anything—it was a pun on _____.", a: "Hi-Fi", alts: ["hifi"], decoys: ["Wide-Fiber", "Wire-Free", "Wireless-Fire"] },
    { id: "p10", cat: "Pop Culture", q: "In the movie 'Scream', the famous Ghostface mask was bought by a producer at a local _____.", a: "Costume shop", alts: ["halloween store", "party store"], decoys: ["Pawn shop", "Museum", "Garage sale"] },
    { id: "p11", cat: "Pop Culture", q: "The hashtag symbol (#) is technically called an _____.", a: "Octothorpe", alts: [], decoys: ["Hexagrid", "Crossmark", "Tickbar"] },
    { id: "p12", cat: "Pop Culture", q: "Netflix originally started in 1997 by mailing _____ in red envelopes.", a: "DVDs", alts: ["dvd"], decoys: ["VHS tapes", "Video games", "CDs"] },
    { id: "p13", cat: "Pop Culture", q: "The first YouTube video ever uploaded, in April 2005, was called 'Me at the _____'.", a: "Zoo", alts: [], decoys: ["Beach", "Park", "Arcade"] },
    { id: "p14", cat: "Pop Culture", q: "Bubble wrap was originally invented in 1957 to be sold as textured _____.", a: "Wallpaper", alts: [], decoys: ["Pool lining", "Carpet padding", "Insulation"] },
    { id: "p15", cat: "Pop Culture", q: "Before launching cars, Lamborghini originally manufactured _____.", a: "Tractors", alts: ["tractor"], decoys: ["Sewing machines", "Bicycles", "Boat engines"] },

    // --- FOOD & EVERYDAY LIFE ---
    { id: "f01", cat: "Food", q: "The white, stringy fibers on the inside of a banana peel are called _____ bundles.", a: "Phloem", alts: [], decoys: ["Xylem", "Pith", "Cortex"] },
    { id: "f02", cat: "Food", q: "Froot Loops cereal pieces are all the exact same _____ flavor, despite their colors.", a: "Fruit", alts: ["froot", "citrus"], decoys: ["Lemon", "Cherry", "Vanilla"] },
    { id: "f03", cat: "Food", q: "White chocolate isn't technically chocolate because it contains zero _____.", a: "Cocoa solids", alts: ["cocoa"], decoys: ["Sugar", "Milk fat", "Vanilla bean"] },
    { id: "f04", cat: "Food", q: "Peanuts aren't actually nuts—they are _____ that grow underground.", a: "Legumes", alts: ["beans"], decoys: ["Tubers", "Roots", "Seeds"] },
    { id: "f05", cat: "Food", q: "The holes in Saltine crackers are put there to let _____ escape during baking so they stay flat.", a: "Steam", alts: ["air"], decoys: ["Salt", "Butter", "Heat"] },
    { id: "f06", cat: "Food", q: "The '57' on a Heinz ketchup bottle doesn't mean 57 ingredients—it was just Henry Heinz's _____.", a: "Lucky number", alts: [], decoys: ["Street address", "Birth year", "Age"] },
    { id: "f07", cat: "Food", q: "In Japan, eating _____ on Christmas Eve has become a massively popular tradition.", a: "KFC", alts: ["fried chicken"], decoys: ["Ramen", "Sushi", "Pizza"] },
    { id: "f08", cat: "Food", q: "Before they were bred to be orange in the Netherlands, most carrots were _____.", a: "Purple", alts: ["yellow"], decoys: ["White", "Red", "Blue"] },
    { id: "f09", cat: "Food", q: "The little white tab on a bread bag is called a _____.", a: "Occlupanid", alts: ["bread clip"], decoys: ["Twistlet", "Crimp tag", "Snaplock"] },
    { id: "f10", cat: "Food", q: "Lobsters were once so cheap and plentiful in colonial America that they were often served to _____.", a: "Prisoners", alts: ["inmates"], decoys: ["Horses", "Dogs", "Sailors"] },
    { id: "f11", cat: "Food", q: "The most stolen food item in grocery stores worldwide is _____.", a: "Cheese", alts: [], decoys: ["Steak", "Chocolate", "Baby formula"] },
    { id: "f12", cat: "Food", q: "Nutella was invented during World War II when a baker added _____ to stretch scarce cocoa.", a: "Hazelnuts", alts: ["nuts"], decoys: ["Almonds", "Peanuts", "Chestnuts"] },
    { id: "f13", cat: "Food", q: "McDonald's once tested a bubblegum-flavored _____ for kids, which flopped miserably.", a: "Broccoli", alts: [], decoys: ["Apple", "French fry", "Pickle"] },
    { id: "f14", cat: "Food", q: "An apple floats in water because roughly 25% of its volume is _____.", a: "Air", alts: [], decoys: ["Sugar", "Foam", "Hollow seeds"] },
    { id: "f15", cat: "Food", q: "The fear of peanut butter sticking to the roof of your mouth is called _____.", a: "Arachibutyrophobia", alts: [], decoys: ["Nutaphobia", "Sticophobia", "Cremaphobia"] },

    // --- SPORTS & GAMES ---
    { id: "sp01", cat: "Sports", q: "The official distance of a marathon (26.2 miles) was set at the 1908 London Olympics so it could finish in front of the _____.", a: "Royal box", alts: ["king", "queen", "palace"], decoys: ["Clock tower", "Train station", "River Thames"] },
    { id: "sp02", cat: "Sports", q: "A regulation golf ball has roughly _____ dimples on average to help it fly farther.", a: "336", alts: ["300", "350"], decoys: ["144", "512", "220"] },
    { id: "sp03", cat: "Sports", q: "The very first basketball games were played using actual _____ baskets with the bottoms still in them.", a: "Peach", alts: [], decoys: ["Apple", "Laundry", "Fishing"] },
    { id: "sp04", cat: "Sports", q: "In baseball, the average lifespan of a major league game ball is only about _____ pitches.", a: "5 to 7", alts: ["6", "5", "7"], decoys: ["20", "15", "30"] },
    { id: "sp05", cat: "Sports", q: "The Pittsburgh Steelers' Terrible Towel was invented in 1975 by radio broadcaster _____.", a: "Myron Cope", alts: ["cope"], decoys: ["Jack Lambert", "Chuck Noll", "Franco Harris"] },
    { id: "sp06", cat: "Sports", q: "Before settling on black and gold, the NHL's Pittsburgh Penguins originally wore _____ uniforms.", a: "Blue", alts: ["light blue", "powder blue"], decoys: ["Red", "Green", "Silver"] },
    { id: "sp07", cat: "Sports", q: "Bowling pins used to be knocked down by human _____ before automatic machines arrived.", a: "Pinboys", alts: ["kids", "boys"], decoys: ["Referees", "Caddies", "Ushers"] },
    { id: "sp08", cat: "Sports", q: "In chess, the term 'Checkmate' comes from a Persian phrase meaning 'the King is _____'.", a: "Helpless", alts: ["dead", "trapped"], decoys: ["Fallen", "Alone", "Captured"] },
    { id: "sp09", cat: "Sports", q: "The Stanley Cup is the only major pro sports trophy that has the _____ of every winning player engraved on it.", a: "Name", alts: ["names"], decoys: ["Birthday", "Jersey number", "Signature"] },
    { id: "sp10", cat: "Sports", q: "A regulation hockey puck is kept _____ before a game so it glides better and bounces less.", a: "Frozen", alts: ["cold", "on ice"], decoys: ["Oiled", "Sanded", "Heated"] },

    // --- GEOGRAPHY, PENNSYLVANIA & WEIRD PLACES ---
    { id: "g01", cat: "Geography", q: "Canada has more _____ than all other countries in the world combined.", a: "Lakes", alts: ["lake"], decoys: ["Islands", "Time zones", "Volcanoes"] },
    { id: "g02", cat: "Geography", q: "Pennsylvania is home to a town called _____, which is famous for an underground coal fire burning since 1962.", a: "Centralia", alts: [], decoys: ["Ashville", "Coalton", "Cinders"] },
    { id: "g03", cat: "Geography", q: "The city of _____ is the only major U.S. city with three rivers meeting right downtown at 'The Point'.", a: "Pittsburgh", alts: [], decoys: ["St. Louis", "Cincinnati", "Kansas City"] },
    { id: "g04", cat: "Geography", q: "Africa is the only continent that sits in all _____ hemispheres.", a: "Four", alts: ["4"], decoys: ["Two", "Three", "Five"] },
    { id: "g05", cat: "Geography", q: "There is a town in Norway simply named _____ (just one letter).", a: "Å", alts: ["A"], decoys: ["O", "E", "I"] },
    { id: "g06", cat: "Geography", q: "Iceland has no _____ at all—not even in the middle of summer.", a: "Mosquitoes", alts: ["mosquito"], decoys: ["Spiders", "Seagulls", "Frogs"] },
    { id: "g07", cat: "Geography", q: "The shortest commercial passenger flight in the world, in Scotland, lasts less than _____ minutes.", a: "Two", alts: ["2"], decoys: ["Eight", "Five", "Twelve"] },
    { id: "g08", cat: "Geography", q: "Russia is so wide that it spans _____ different time zones.", a: "11", alts: ["eleven"], decoys: ["7", "9", "14"] },
    { id: "g09", cat: "Geography", q: "Sudan actually has more _____ than Egypt.", a: "Pyramids", alts: ["pyramid"], decoys: ["Deserts", "Camels", "Museums"] },
    { id: "g10", cat: "Geography", q: "The state of _____ is the only U.S. state whose name is just one syllable.", a: "Maine", alts: [], decoys: ["Texas", "Utah", "Ohio"] }
  ];

  // Expand pool programmatically with extra bizarre word-origin & trivia blanks
  const EXTRA = [
    { id: "e01", cat: "Word Origins", q: "The word 'muscle' comes from a Latin word that literally means 'little _____'.", a: "Mouse", alts: [], decoys: ["Rope", "Rock", "Leaf"] },
    { id: "e02", cat: "Word Origins", q: "The word 'avocado' comes from an Aztec word meaning _____.", a: "Testicle", alts: [], decoys: ["Green stone", "Forest butter", "Tree egg"] },
    { id: "e03", cat: "Word Origins", q: "The word 'robot' comes from a Czech word meaning 'forced _____'.", a: "Labor", alts: ["work"], decoys: ["Metal", "Walking", "Thinking"] },
    { id: "e04", cat: "Word Origins", q: "The word 'clue' originally referred to a ball of _____ (like the one used to escape a maze).", a: "Yarn", alts: ["thread", "string"], decoys: ["Wax", "Glass", "Paper"] },
    { id: "e05", cat: "Word Origins", q: "The word 'salary' comes from the Latin word for _____, which Roman soldiers used to buy supplies.", a: "Salt", alts: [], decoys: ["Silver", "Sandals", "Bread"] },
    { id: "e06", cat: "Everyday", q: "The average person spends roughly _____ months of their life waiting at red traffic lights.", a: "Six", alts: ["6"], decoys: ["Two", "Twelve", "Eighteen"] },
    { id: "e07", cat: "Everyday", q: "A 'jiffy' is an actual scientific unit of time equal to 1/100th of a _____.", a: "Second", alts: [], decoys: ["Minute", "Millisecond", "Hour"] },
    { id: "e08", cat: "Everyday", q: "The little pocket inside your jeans' front right pocket was originally designed for a _____.", a: "Pocket watch", alts: ["watch"], decoys: ["Compass", "Matchbox", "Lighter"] },
    { id: "e09", cat: "Everyday", q: "Rubber bands last longer when you keep them stored in the _____.", a: "Refrigerator", alts: ["fridge"], decoys: ["Dark", "Sun", "Water"] },
    { id: "e10", cat: "Everyday", q: "The inventor of the Rubik's Cube took _____ month(s) to solve it himself the first time.", a: "One", alts: ["1"], decoys: ["Three", "Six", "Twelve"] },
    { id: "e11", cat: "Everyday", q: "Every odd number in English contains the letter _____.", a: "E", alts: [], decoys: ["O", "N", "T"] },
    { id: "e12", cat: "Everyday", q: "The letter _____ is the only letter that does not appear in any U.S. state name.", a: "Q", alts: [], decoys: ["Z", "X", "J"] },
    { id: "e13", cat: "Everyday", q: "The average keyboard has more _____ per square inch than a public toilet seat.", a: "Bacteria", alts: ["germs"], decoys: ["Dust mites", "Crumbs", "Dead skin"] },
    { id: "e14", cat: "Everyday", q: "The world's longest English word without a true vowel (a, e, i, o, u) is _____.", a: "Rhythms", alts: ["rhythm"], decoys: ["Crypts", "Glyphs", "Myths"] },
    { id: "e15", cat: "Everyday", q: "When you crack your knuckles, the popping sound is actually _____ bubbles collapsing.", a: "Gas", alts: ["air", "nitrogen"], decoys: ["Water", "Bone", "Cartilage"] },
    { id: "e16", cat: "Animals", q: "A newborn kangaroo (joey) is only about the size of a _____.", a: "Jellybean", alts: ["lima bean", "grape"], decoys: ["Golf ball", "Walnut", "Lemon"] },
    { id: "e17", cat: "Animals", q: "Sharks do not have a single _____ anywhere in their bodies.", a: "Bone", alts: ["bones"], decoys: ["Lung", "Eyelid", "Muscle"] },
    { id: "e18", cat: "Animals", q: "A group of owls is officially called a _____.", a: "Parliament", alts: [], decoys: ["Senate", "Library", "Council"] },
    { id: "e19", cat: "Animals", q: "An ostrich's eye is actually bigger than its _____.", a: "Brain", alts: [], decoys: ["Heart", "Beak", "Egg"] },
    { id: "e20", cat: "Animals", q: "Elephants are the only land mammals that physically cannot _____.", a: "Jump", alts: [], decoys: ["Swim", "Whisper", "Cry"] }
  ];

  const ALL_PROMPTS = [...PROMPTS, ...EXTRA];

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

    const customObjs = (customList || [])
      .filter((c) => c && c.q && c.a)
      .map((c, idx) => ({
        id: c.id || `cust_${idx}`,
        cat: c.cat || "Custom",
        q: String(c.q).trim(),
        a: String(c.a).trim(),
        alts: c.alts || [],
        decoys: c.decoys || ["Mystery", "Wild guess", "Nope"]
      }));

    const avail = shuffle([...customObjs, ...ALL_PROMPTS]).filter((p) => !used.has(p.id));
    const pool = avail.length >= count ? avail : shuffle([...customObjs, ...ALL_PROMPTS]);
    return pool.slice(0, count);
  }

  window.BLUFFLINE_PROMPTS = {
    ALL_PROMPTS,
    totalCount: ALL_PROMPTS.length,
    getUniquePrompts
  };
})();

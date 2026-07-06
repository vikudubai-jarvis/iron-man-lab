// ---------- CHARACTERS ----------
// Each character has a specialization (category) that decides which
// questions are favored during their course. Icons are plain emoji +
// a color badge (no copyrighted artwork), so the game is original art
// while still being clearly Marvel-universe themed.
const CHARACTERS = [
  { id: "ironman",      name: "Iron Man",        category: "tech",       color: "#B8232B", emoji: "🦾", blurb: "Genius inventor in a high-tech suit." },
  { id: "blackpanther",  name: "Black Panther",   category: "tech",       color: "#5B3FA0", emoji: "🐾", blurb: "King and protector of Wakanda." },
  { id: "ultron",        name: "Ultron",          category: "tech",       color: "#5F6B6D", emoji: "🤖", blurb: "A robot built to think for itself." },
  { id: "thor",          name: "Thor",            category: "magic",      color: "#3B6FB5", emoji: "⚡", blurb: "Asgardian prince with a mighty hammer." },
  { id: "loki",          name: "Loki",            category: "magic",      color: "#2E6B4F", emoji: "🎭", blurb: "Trickster full of clever illusions." },
  { id: "hulk",          name: "Hulk",            category: "strength",   color: "#4C9A4C", emoji: "💪", blurb: "Gets stronger the angrier he gets." },
  { id: "thanos",        name: "Thanos",          category: "strength",   color: "#6E4B8A", emoji: "🪐", blurb: "A mighty titan from a distant planet." },
  { id: "spiderman",     name: "Spider-Man",      category: "science",    color: "#C0392B", emoji: "🕷️", blurb: "A young hero with amazing spider powers." },
  { id: "greengoblin",   name: "Green Goblin",    category: "science",    color: "#5F8B3B", emoji: "🧪", blurb: "A scientist who loves wild inventions." },
  { id: "blackwidow",    name: "Black Widow",     category: "stealth",    color: "#2C2C2C", emoji: "🕶️", blurb: "A super spy with clever tricks." },
  { id: "cap",           name: "Captain America", category: "leadership", color: "#2F5FA8", emoji: "🛡️", blurb: "A brave leader with an unbreakable shield." },
  { id: "pepper",        name: "Pepper Potts",    category: "leadership", color: "#B8862C", emoji: "💼", blurb: "Sharp, calm, and always in charge." }
];

const CATEGORY_LABELS = {
  tech: "Tech & Gadgets",
  magic: "Magic & Mythology",
  strength: "Strength & Power",
  science: "Science & Genius",
  stealth: "Stealth & Strategy",
  leadership: "Leadership & Heart"
};

// ---------- QUESTIONS ----------
// difficulty: "easy" | "medium" | "hard"
// options[correct] holds the right answer's index (0-3)
const QUESTIONS = [
  // TECH
  { category: "tech", difficulty: "easy", text: "What is Iron Man's real name?", options: ["Tony Stark", "Steve Rogers", "Bruce Banner", "Peter Parker"], correct: 0 },
  { category: "tech", difficulty: "easy", text: "What powers Iron Man's suit and keeps him alive?", options: ["An Arc Reactor", "A battery pack", "A solar panel", "A magic ring"], correct: 0 },
  { category: "tech", difficulty: "easy", text: "What is the name of Black Panther's home country?", options: ["Wakanda", "Sokovia", "Asgard", "Latveria"], correct: 0 },
  { category: "tech", difficulty: "medium", text: "What super-strong metal makes Black Panther's suit so tough?", options: ["Vibranium", "Adamantium", "Titanium", "Gold"], correct: 0 },
  { category: "tech", difficulty: "medium", text: "Who built the robot Ultron to help protect the world?", options: ["Tony Stark and Bruce Banner", "Thor", "Nick Fury", "Loki"], correct: 0 },
  { category: "tech", difficulty: "medium", text: "What does Iron Man's helmet show him to help him fly and fight?", options: ["A heads-up display", "A paper map", "Nothing at all", "A mirror"], correct: 0 },
  { category: "tech", difficulty: "hard", text: "What is the name of Tony Stark's helpful AI assistant?", options: ["J.A.R.V.I.S.", "Ultron", "Echo", "Nova"], correct: 0 },
  { category: "tech", difficulty: "hard", text: "What rare metal is Wakanda's most valuable resource, found in a huge meteor crater?", options: ["Vibranium", "Gold", "Diamonds", "Oil"], correct: 0 },

  // MAGIC
  { category: "magic", difficulty: "easy", text: "What is Thor's magical hammer called?", options: ["Mjolnir", "Excalibur", "Gungnir", "Stormbreaker"], correct: 0 },
  { category: "magic", difficulty: "easy", text: "What realm is Thor's home?", options: ["Asgard", "Wakanda", "Earth", "Titan"], correct: 0 },
  { category: "magic", difficulty: "easy", text: "Loki is known as the God of...?", options: ["Mischief", "Thunder", "War", "Strength"], correct: 0 },
  { category: "magic", difficulty: "medium", text: "What kind of weather can Thor control?", options: ["Thunder and lightning", "Snowstorms only", "Sunshine only", "Fog"], correct: 0 },
  { category: "magic", difficulty: "medium", text: "Loki is Thor's adopted...?", options: ["Brother", "Father", "Uncle", "Cousin"], correct: 0 },
  { category: "magic", difficulty: "medium", text: "What is the glowing bridge that connects Asgard to other worlds?", options: ["The Bifrost", "Rainbow Road", "Skywalk", "Starway"], correct: 0 },
  { category: "magic", difficulty: "hard", text: "What new weapon, an axe, does Thor pick up in later adventures?", options: ["Stormbreaker", "Mjolnir", "Gungnir", "Excalibur"], correct: 0 },
  { category: "magic", difficulty: "hard", text: "Who is the ruler of Asgard and Thor's father?", options: ["Odin", "Zeus", "Heimdall", "Loki"], correct: 0 },

  // STRENGTH
  { category: "strength", difficulty: "easy", text: "What color does Bruce Banner turn when he becomes the Hulk?", options: ["Green", "Blue", "Red", "Purple"], correct: 0 },
  { category: "strength", difficulty: "easy", text: "What happens to Bruce Banner when he gets very angry?", options: ["He turns into the Hulk", "He falls asleep", "He disappears", "He turns invisible"], correct: 0 },
  { category: "strength", difficulty: "easy", text: "Thanos searches for powerful items called Infinity...?", options: ["Stones", "Rings", "Crystals", "Coins"], correct: 0 },
  { category: "strength", difficulty: "medium", text: "What is the Hulk's famous catchphrase?", options: ["\"Hulk smash!\"", "\"Hulk fly!\"", "\"Hulk hide!\"", "\"Hulk sleep!\""], correct: 0 },
  { category: "strength", difficulty: "medium", text: "What color is Thanos's skin?", options: ["Purple", "Green", "Blue", "Gray"], correct: 0 },
  { category: "strength", difficulty: "medium", text: "What is Bruce Banner's job when he isn't the Hulk?", options: ["Scientist", "Chef", "Pilot", "Teacher"], correct: 0 },
  { category: "strength", difficulty: "hard", text: "How many Infinity Stones are there in total?", options: ["6", "3", "9", "12"], correct: 0 },
  { category: "strength", difficulty: "hard", text: "What is the name of Thanos's home planet?", options: ["Titan", "Asgard", "Wakanda", "Earth"], correct: 0 },

  // SCIENCE
  { category: "science", difficulty: "easy", text: "What is Spider-Man's real name?", options: ["Peter Parker", "Tony Stark", "Norman Osborn", "Harry Osborn"], correct: 0 },
  { category: "science", difficulty: "easy", text: "How did Peter Parker get his spider powers?", options: ["A spider bite", "A magic potion", "An alien ring", "A lightning bolt"], correct: 0 },
  { category: "science", difficulty: "easy", text: "What does Spider-Man shoot to swing around the city?", options: ["Webs", "Fire", "Ice", "Lightning"], correct: 0 },
  { category: "science", difficulty: "medium", text: "What is Green Goblin's real name?", options: ["Norman Osborn", "Peter Parker", "Otto Octavius", "Harry Osborn"], correct: 0 },
  { category: "science", difficulty: "medium", text: "What does Green Goblin ride through the sky?", options: ["A glider", "A broomstick", "A jetpack only", "A dragon"], correct: 0 },
  { category: "science", difficulty: "medium", text: "What city does Spider-Man mostly protect?", options: ["New York City", "Wakanda", "Asgard", "Gotham"], correct: 0 },
  { category: "science", difficulty: "hard", text: "What is the name of Peter Parker's high school?", options: ["Midtown High", "Central High", "Riverdale High", "Westview High"], correct: 0 },
  { category: "science", difficulty: "hard", text: "What shape are the bombs Green Goblin likes to throw?", options: ["Pumpkins", "Snowballs", "Stars", "Circles"], correct: 0 },

  // STEALTH
  { category: "stealth", difficulty: "easy", text: "What is Black Widow's real name?", options: ["Natasha Romanoff", "Wanda Maximoff", "Carol Danvers", "Pepper Potts"], correct: 0 },
  { category: "stealth", difficulty: "easy", text: "What is Black Widow best known for?", options: ["Spy skills and fighting", "Flying", "Super strength", "Shooting lasers"], correct: 0 },
  { category: "stealth", difficulty: "easy", text: "What team does Black Widow belong to?", options: ["The Avengers", "The Guardians of the Galaxy", "The Fantastic Four", "The X-Men"], correct: 0 },
  { category: "stealth", difficulty: "medium", text: "What was Black Widow trained to be before joining the Avengers?", options: ["A secret spy", "A doctor", "A pilot", "A teacher"], correct: 0 },
  { category: "stealth", difficulty: "medium", text: "What color is Black Widow's suit mostly?", options: ["Black", "Red", "Blue", "Gold"], correct: 0 },
  { category: "stealth", difficulty: "medium", text: "What gadgets does Black Widow use to give enemies a shock?", options: ["Widow's Bite stingers", "A magic wand", "A hammer", "A shield"], correct: 0 },
  { category: "stealth", difficulty: "hard", text: "What is Black Widow's fighting style mostly based on?", options: ["Martial arts and gymnastics", "Magic spells", "Super strength", "Flying"], correct: 0 },
  { category: "stealth", difficulty: "hard", text: "Black Widow is one of the few Avengers without super powers - what does she rely on instead?", options: ["Training and skill", "Magic", "A suit of armor", "Super speed"], correct: 0 },

  // LEADERSHIP
  { category: "leadership", difficulty: "easy", text: "What is Captain America's real name?", options: ["Steve Rogers", "Tony Stark", "Sam Wilson", "Bucky Barnes"], correct: 0 },
  { category: "leadership", difficulty: "easy", text: "What shape is Captain America's shield?", options: ["A circle", "A square", "A triangle", "A star"], correct: 0 },
  { category: "leadership", difficulty: "easy", text: "What is Pepper Potts's job at Stark Industries?", options: ["She runs the company", "She's a scientist", "She's a pilot", "She's a teacher"], correct: 0 },
  { category: "leadership", difficulty: "medium", text: "What special serum gave Steve Rogers his super strength?", options: ["The Super Soldier Serum", "A magic potion", "A spider bite", "Gamma rays"], correct: 0 },
  { category: "leadership", difficulty: "medium", text: "What is Pepper Potts's relationship to Tony Stark?", options: ["His close partner and eventually his wife", "His sister", "His teacher", "His boss"], correct: 0 },
  { category: "leadership", difficulty: "medium", text: "What material is Captain America's shield made of?", options: ["Vibranium", "Gold", "Wood", "Plastic"], correct: 0 },
  { category: "leadership", difficulty: "hard", text: "What is the name of Captain America's best friend from the army?", options: ["Bucky", "Robbie", "Sammy", "Tony"], correct: 0 },
  { category: "leadership", difficulty: "hard", text: "What happens to Captain America after being frozen in ice for many years?", options: ["He wakes up decades later in the present day", "He stays young without any time passing", "He retires right away", "He loses his memory forever"], correct: 0 }
];

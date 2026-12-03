import type { Game } from "@/lib/types";

// All 15 traditional Indian games.
// The first 6 are the mandated games with complete information.

export const GAMES: Game[] = [
  // ── 1. Gilli-Danda ────────────────────────────────────────────────────────
  {
    id: "gilli-danda",
    name: "Gilli-Danda",
    emoji: "🏏",
    minPlayers: 2,
    maxPlayers: 6,
    ageGroup: ["6-10", "11-14"],
    shortDescription:
      "An ancient bat-and-stick game where players flick a small peg into the air and hit it as far as possible.",
    rules: [
      "Draw a small oval pit in the ground, about 6 inches long and 3 inches wide.",
      "Place the gilli (small tapered wooden peg, ~6 inches) across the pit.",
      "Player 1 uses the danda (long stick, ~2 feet) to flick the gilli into the air from the pit.",
      "While the gilli is in the air, the batter hits it as far as possible with the danda.",
      "The fielding team tries to catch or retrieve the gilli.",
      "If a fielder catches the gilli before it lands, the batter is out.",
      "If not caught, the batter scores points based on how many danda-lengths the gilli traveled.",
      "Each player gets three attempts per turn. The player with the highest score wins.",
    ],
    difficulty: "medium",
    energyLevel: "high",
    spaceRequired: "large",
    tags: ["outdoor", "bat-and-ball", "traditional", "competitive", "coordination"],
    culturalOrigin:
      "Gilli-Danda is believed to be over 2,500 years old, referenced in ancient Hindu scriptures and considered a precursor to cricket and baseball. It was played across the Indian subcontinent, Persia, and Southeast Asia. The game was particularly popular in rural India and was often played by boys on open fields and village commons during festivals and after the harvest season.",
  },

  // ── 2. Kancha (Marbles) ───────────────────────────────────────────────────
  {
    id: "kancha",
    name: "Kancha",
    emoji: "🔮",
    minPlayers: 2,
    maxPlayers: 6,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "A classic marble shooting game where players knock opponents' marbles out of a ring using their own.",
    rules: [
      "Draw a circle of about 2 feet diameter on the ground.",
      "Each player places an equal number of marbles (kanchas) inside the ring.",
      "Decide the shooting order by rolling a marble — closest to the line goes first.",
      "Players shoot from outside the ring by flicking a marble with their thumb.",
      "If your marble knocks another out of the ring, you keep that marble.",
      "If your marble stays inside the ring after a shot, it becomes part of the pool.",
      "Continue taking turns until all marbles have been knocked out of the ring.",
      "The player with the most marbles at the end wins.",
    ],
    difficulty: "easy",
    energyLevel: "low",
    spaceRequired: "small",
    tags: ["ground-game", "skill", "strategy", "small-group", "classic"],
    culturalOrigin:
      "Kancha (also called Goti or Lakhoti in different regions) has been played in India for centuries, with clay marbles found in archaeological sites dating back to the Indus Valley Civilisation. The game spread along trade routes and was beloved in every Indian state under different regional names. Glass marbles replaced clay ones in the 20th century, and the game was a staple of school recesses and neighbourhood lanes throughout India.",
  },

  // ── 3. Stapu (Hopscotch) ──────────────────────────────────────────────────
  {
    id: "stapu",
    name: "Stapu",
    emoji: "🦶",
    minPlayers: 2,
    maxPlayers: 6,
    ageGroup: ["3-5", "6-10", "mixed"],
    shortDescription:
      "A fun hopping game where players toss a stone onto numbered squares and hop through the grid to retrieve it.",
    rules: [
      "Draw a hopscotch grid with chalk: squares numbered 1–8, with singles and doubles alternating.",
      "Each player needs a small flat stone or token as their marker.",
      "Player 1 tosses the stone onto Square 1 — it must land cleanly inside the box.",
      "Hop through all squares on one foot (singles) or two feet (doubles), skipping the square with the stone.",
      "At the end, turn around and hop back; pause at the square before the stone to pick it up.",
      "If you step on a line, lose your balance, or the stone lands on a line, your turn ends.",
      "On the next turn, toss the stone to Square 2, and so on.",
      "The first player to complete the full grid (squares 1–8) wins.",
    ],
    difficulty: "easy",
    energyLevel: "medium",
    spaceRequired: "small",
    tags: ["hopping", "balance", "girls-game", "outdoor", "pavement"],
    culturalOrigin:
      "Stapu is the Indian version of hopscotch, one of the most universal children's games found across cultures from ancient Rome to China. In India it is known as Stapu in the North, Kunte Bille in Karnataka, and Tokkudu Billa in Andhra Pradesh. Traditionally played on open courtyards or streets, Stapu has long been a popular game among girls in neighbourhoods and school playgrounds, celebrated for building balance, coordination, and counting skills.",
  },

  // ── 4. Kho-Kho ───────────────────────────────────────────────────────────
  {
    id: "kho-kho",
    name: "Kho-Kho",
    emoji: "🏃",
    minPlayers: 12,
    maxPlayers: 16,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "A fast-paced team tag game where chasers sit in a row and take turns pursuing runners.",
    rules: [
      "Two teams of 9 players each. One team is the chasers, the other the runners.",
      "8 chasers sit in a row on the central lane, alternating directions they face. 1 chaser is active.",
      "3 runners enter the field at a time. The active chaser tries to tag them.",
      "The active chaser can only run in one direction and cannot cross the central pole.",
      "To change direction, the chaser touches a sitting teammate and says 'Kho!' — that player becomes the new active chaser.",
      "If a runner is tagged, they are out. Fresh runners enter when all 3 from a batch are tagged.",
      "The chasing team scores points for each runner tagged; the running team scores for time survived.",
      "Teams swap roles after a fixed time limit. The team with more points wins.",
    ],
    difficulty: "hard",
    energyLevel: "high",
    spaceRequired: "large",
    tags: ["team-sport", "running", "outdoor", "competitive", "national-sport"],
    culturalOrigin:
      "Kho-Kho is one of India's oldest indigenous sports, with origins possibly dating back to ancient Maharashtra. It is closely associated with the Rathera, a chariot-based version described in the Mahabharata. The sport was formally organised in Pune at the Deccan Gymkhana club in 1914, and today it is the second most popular traditional sport in India after Kabaddi, with national and international championships held regularly.",
  },

  // ── 5. Chhupan Chhupai (Hide and Seek) ───────────────────────────────────
  {
    id: "chhupan-chhupai",
    name: "Chhupan Chhupai",
    emoji: "🙈",
    minPlayers: 4,
    maxPlayers: 10,
    ageGroup: ["3-5", "6-10", "mixed"],
    shortDescription:
      "The beloved Indian hide-and-seek game where the seeker counts with eyes closed while others hide.",
    rules: [
      "Choose one player to be 'It' (the seeker) by counting out or a quick vote.",
      "Designate a 'den' — a tree, wall, or pole that is the safe base.",
      "The seeker stands at the den, covers their eyes, and counts loudly to 20 (or 50 for older players).",
      "All other players scatter and hide in the play area.",
      "After counting, the seeker calls 'Ready or not, here I come!' and begins searching.",
      "If the seeker spots a hidden player, they race back to the den and call the player's name.",
      "If the hidden player reaches the den before the seeker, they are safe.",
      "If tagged, the player is 'caught'. The first caught player becomes 'It' in the next round.",
    ],
    difficulty: "easy",
    energyLevel: "medium",
    spaceRequired: "medium",
    tags: ["classic", "all-ages", "outdoor", "evening-game", "neighbourhood"],
    culturalOrigin:
      "Chhupan Chhupai (meaning 'hiding-seeking' in Hindi) is the timeless Indian hide-and-seek and is one of the first games children learn across the subcontinent. References to games of hiding and seeking appear in the Puranas and in classical Sanskrit literature. The game transcends regional boundaries — it is called Lukka-Chuppi in some states, Icce-Guddu in Andhra Pradesh, and Kuttikkolam in Kerala — but the joy and rules remain universally the same.",
  },

  // ── 6. Langdi (One-Legged Tag) ────────────────────────────────────────────
  {
    id: "langdi",
    name: "Langdi",
    emoji: "🦵",
    minPlayers: 4,
    maxPlayers: 12,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "A hopping tag game where the catcher must hop on one leg while trying to tag running opponents.",
    rules: [
      "Define the play area boundaries clearly and explain them to all players.",
      "Choose one player to be the tagger (Langdi). They must hop on one leg throughout.",
      "If the Langdi puts their second foot down, they lose their turn and must start the hopping count again.",
      "The Langdi chases and tries to tag other players who can run freely on both feet.",
      "Tagged players must also start hopping on one leg and join the Langdi in chasing others.",
      "The last remaining player on two feet wins the round and becomes the new Langdi.",
      "Players who hop out of the boundary line are automatically tagged.",
      "Rotate the starting Langdi each round so everyone gets a turn.",
    ],
    difficulty: "medium",
    energyLevel: "high",
    spaceRequired: "medium",
    tags: ["tag", "hopping", "outdoor", "fitness", "balance"],
    culturalOrigin:
      "Langdi (literally 'lame' or 'one-legged') is a popular traditional tag game played across Maharashtra, Gujarat, and other Indian states. It is especially celebrated as the state sport of Maharashtra. Langdi tournaments are held at school, district, and national levels in India, making it one of the few traditional games to have a formal competitive structure. The game builds extraordinary balance, leg strength, and stamina.",
  },

  // ── 7. Kabaddi ───────────────────────────────────────────────────────────
  {
    id: "kabaddi",
    name: "Kabaddi",
    emoji: "💪",
    minPlayers: 12,
    maxPlayers: 24,
    ageGroup: ["11-14", "mixed"],
    shortDescription:
      "India's national sport — a team game where a raider holds their breath and chants while tagging opponents.",
    rules: [
      "Divide into two teams of 7 players each with up to 5 substitutes.",
      "Flip a coin; the winning team sends a 'raider' into the opposing half.",
      "The raider must chant 'kabaddi-kabaddi' continuously without taking a breath.",
      "The raider tries to tag as many defenders as possible and return to their half.",
      "Tagged defenders are out; defenders try to tackle and hold the raider.",
      "If the raider is held until they take a breath, the raider is out.",
      "Tagged-out players are revived when their team scores a point.",
      "Teams alternate raiding. The team with the most points after 40 minutes wins.",
    ],
    difficulty: "hard",
    energyLevel: "high",
    spaceRequired: "large",
    tags: ["national-sport", "contact-sport", "team", "competitive", "strength"],
    culturalOrigin:
      "Kabaddi is one of India's oldest games, with origins described in the Mahabharata where Arjuna is said to have demonstrated Kabaddi-like skills. The name possibly derives from the Tamil 'kai-pidi' meaning 'to hold hands'. It is the national sport of Bangladesh and the state sport of several Indian states, and was included in the Asian Games in 1990. The Pro Kabaddi League (est. 2014) brought the game to global audiences.",
  },

  // ── 8. Lagori (Seven Stones) ──────────────────────────────────────────────
  {
    id: "lagori",
    name: "Lagori",
    emoji: "🪨",
    minPlayers: 6,
    maxPlayers: 14,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "Teams compete to knock down a stack of seven stones with a ball, then rebuild it before getting tagged.",
    rules: [
      "Stack 7 flat stones into a pile at the centre. Divide into two teams.",
      "Team A (throwers) tries to knock down the stone stack from a throwing line.",
      "Each player gets up to 3 attempts. If the stack isn't knocked, teams swap.",
      "If the stack is knocked down, Team B (fielders) picks up the ball.",
      "Team A must rebuild the stone stack while Team B pelts them (gently) with the ball.",
      "If a Team A player is hit by the ball while trying to rebuild, they are out.",
      "If Team A fully rebuilds the stack before all members are out, Team A wins the round.",
      "If Team B hits all Team A members, Team B wins. Teams swap roles each round.",
    ],
    difficulty: "medium",
    energyLevel: "high",
    spaceRequired: "medium",
    tags: ["team-game", "throwing", "strategy", "outdoor", "classic"],
    culturalOrigin:
      "Lagori (also called Pittu, Satoliya, or Dikori depending on the region) is played all across India and is believed to have been played for over 5,000 years. References appear in mythology linking the game to Lord Krishna, who reportedly played it during his childhood in Vrindavan. The game builds teamwork, throwing accuracy, and quick reflexes, and remains especially popular in Maharashtra, Karnataka, and Andhra Pradesh.",
  },

  // ── 9. Pitthu ────────────────────────────────────────────────────────────
  {
    id: "pitthu",
    name: "Pitthu Garam",
    emoji: "⚾",
    minPlayers: 6,
    maxPlayers: 12,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "A ball-and-stack game where the hitting team tries to rebuild a pile of stones while dodging the fielding team's throws.",
    rules: [
      "Stack 5–7 flat stones. Mark a hitting line about 15 feet away.",
      "Team A hits the stack with a soft ball from the line.",
      "Once the stack is knocked, Team B grabs the ball and tries to tag Team A players.",
      "Team A's goal: rebuild the stone stack without being tagged by the ball.",
      "Team A members can pass the responsibility of rebuilding among themselves.",
      "A Team A player is eliminated if hit by the ball while not rebuilding.",
      "If the stack is rebuilt successfully, Team A scores a point.",
      "If all Team A members are eliminated, Team B scores. Swap roles after each round.",
    ],
    difficulty: "medium",
    energyLevel: "high",
    spaceRequired: "medium",
    tags: ["ball-game", "team", "outdoor", "coordination", "strategy"],
    culturalOrigin:
      "Pitthu Garam (also called Saat Pathar in some regions) is a close cousin of Lagori and is especially popular in North India, Punjab, and Uttar Pradesh. The game was a staple of summer afternoons in Indian mohallas (neighbourhoods) and taught children the values of teamwork, quick decision-making, and sportsmanship. It is frequently cited by Indian adults as one of their most treasured childhood memories.",
  },

  // ── 10. Pakdam Pakdai ─────────────────────────────────────────────────────
  {
    id: "pakdam-pakdai",
    name: "Pakdam Pakdai",
    emoji: "🏃‍♂️",
    minPlayers: 4,
    maxPlayers: 10,
    ageGroup: ["3-5", "6-10", "mixed"],
    shortDescription:
      "The classic Indian tag game — if you are tagged, you become the new chaser.",
    rules: [
      "Choose one player to be 'It' (the catcher) using a counting rhyme.",
      "Define the play area clearly.",
      "The catcher chases all other players and tries to tag (touch) any one of them.",
      "Tagged players become the new 'It' and immediately start chasing.",
      "Players can shout 'I am a stone!' and freeze in place for 5 seconds for temporary safety.",
      "Each player can use the 'stone' immunity only once per round.",
      "No player may re-tag the person who just tagged them (the previous 'It').",
      "Play for a set time; the player who is 'It' the fewest times wins.",
    ],
    difficulty: "easy",
    energyLevel: "high",
    spaceRequired: "medium",
    tags: ["tag", "running", "all-ages", "classic", "neighbourhood"],
    culturalOrigin:
      "Pakdam Pakdai (literally 'catch-catch') is the universal Indian tag game and arguably the most widely played children's game in the country. Variants of tag appear in every culture around the world, and India's version has countless regional sub-types. It is called Aais Paais in Maharashtra, Kho in some regions, and simply 'Touch' in English-medium schools. The game requires nothing but space and energy.",
  },

  // ── 11. Lattu (Top Spinning) ──────────────────────────────────────────────
  {
    id: "lattu",
    name: "Lattu",
    emoji: "🌀",
    minPlayers: 2,
    maxPlayers: 8,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "Players wind string around a wooden top and launch it; the top spinning longest wins.",
    rules: [
      "Each player has their own lattu (wooden top) and string.",
      "Wind the string tightly around the top from tip to shoulder in even coils.",
      "Hold the loose end of the string and throw the top forcefully toward the ground.",
      "Release the string at the moment of throw to make the top spin.",
      "The top that keeps spinning the longest wins the round.",
      "Advanced play: land your spinning top on another top to knock it out of a circle.",
      "If a top lands outside the marked circle, it is eliminated.",
      "The player whose top spins last or remains in the circle wins.",
    ],
    difficulty: "medium",
    energyLevel: "low",
    spaceRequired: "small",
    tags: ["skill-game", "solo", "small-group", "dexterity", "classic"],
    culturalOrigin:
      "Lattu (also called Bongaram in Tamil Nadu) has been a beloved toy in India for over a thousand years. Wooden tops were found in archaeological excavations at sites across the ancient world, and the Indian lattu is distinguished by its peg-and-string design. Lattu competitions were a fixture of Holi and Diwali celebrations, with skilled players able to control the top mid-spin to perform tricks. The game is closely tied to the childhoods of multiple generations of Indians.",
  },

  // ── 12. Rumal Jhapatta (Handkerchief Drop) ────────────────────────────────
  {
    id: "rumal-jhapatta",
    name: "Rumal Jhapatta",
    emoji: "🧣",
    minPlayers: 6,
    maxPlayers: 20,
    ageGroup: ["3-5", "6-10", "mixed"],
    shortDescription:
      "Players sit in a circle while one sneaks a handkerchief behind a sitter; that player must chase before being tapped again.",
    rules: [
      "All players except one sit in a circle, facing inward.",
      "The standing player ('It') holds a rumal (handkerchief or cloth).",
      "'It' walks around the outside of the circle, secretly dropping the rumal behind one player.",
      "If a seated player feels or notices the rumal, they grab it and chase 'It'.",
      "'It' must run around the circle and sit in the chaser's empty spot before being tagged.",
      "If 'It' is tagged, they remain 'It' for the next round.",
      "If 'It' sits down safely, the player who didn't notice becomes the new 'It'.",
      "If 'It' goes around the full circle without anyone noticing, the player behind whom it was dropped is tapped and must become 'It'.",
    ],
    difficulty: "easy",
    energyLevel: "medium",
    spaceRequired: "medium",
    tags: ["circle-game", "all-ages", "indoor-outdoor", "classic", "group"],
    culturalOrigin:
      "Rumal Jhapatta (the Indian version of Duck, Duck, Goose) is a classic circle game played at family gatherings, school events, and village fairs across India for generations. The game builds alertness, anticipation, and speed, and was traditionally played by children of all ages together. 'Rumal' meaning handkerchief was the traditional prop, though any small cloth works. It is called Rummal Chori in some regions of South India.",
  },

  // ── 13. Chain Chain ───────────────────────────────────────────────────────
  {
    id: "chain-chain",
    name: "Chain Chain",
    emoji: "⛓️",
    minPlayers: 6,
    maxPlayers: 20,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "Tagged players must hold hands and form a growing chain, chasing the remaining free players.",
    rules: [
      "Choose one player to start as the first link in the chain.",
      "The chain player must hold one hand behind their back; the other hand is used to tag.",
      "When a free player is tagged, they join the chain by holding hands.",
      "The chain must stay connected at all times — no breaking the chain.",
      "Only the two players at the ends of the chain can tag free players.",
      "If the chain breaks, all tagged players are freed and the game restarts.",
      "Free players may duck under the chain arms to escape but cannot break the hand grip.",
      "The last free player wins and becomes the first link in the next round.",
    ],
    difficulty: "easy",
    energyLevel: "high",
    spaceRequired: "large",
    tags: ["tag", "group", "outdoor", "cooperative", "running"],
    culturalOrigin:
      "Chain Chain (also called 'Chain Tag') is a school playground staple that has been played across India for decades. The collaborative chasing mechanic makes it a unique blend of individual running and group teamwork — a chain of 10 children running together is both hilarious and exciting. The game is a favourite of physical education teachers for its ability to include all players and build coordination.",
  },

  // ── 14. Vish Amrit (Poison-Nectar) ───────────────────────────────────────
  {
    id: "vish-amrit",
    name: "Vish Amrit",
    emoji: "✨",
    minPlayers: 4,
    maxPlayers: 12,
    ageGroup: ["6-10", "11-14", "mixed"],
    shortDescription:
      "One player is 'poison', another is 'nectar'; being touched by poison freezes you, nectar revives you.",
    rules: [
      "Choose two players: one is 'Vish' (poison) and one is 'Amrit' (nectar/antidote).",
      "All remaining players run freely inside the play area.",
      "Vish chases players and tries to touch them. A touched player must freeze in place.",
      "Amrit runs to frozen players and touches them to revive them (they can run again).",
      "Vish must freeze ALL players at the same time to win the round.",
      "Amrit must keep reviving players to prevent this.",
      "If Vish freezes all players simultaneously, Vish wins and swaps with a new player.",
      "Set a time limit: if Amrit prevents a full freeze for 3 minutes, Amrit wins.",
    ],
    difficulty: "easy",
    energyLevel: "medium",
    spaceRequired: "medium",
    tags: ["tag", "rescue", "all-ages", "outdoor", "fantasy"],
    culturalOrigin:
      "Vish Amrit (meaning 'Poison and Nectar') draws its name from the Hindu mythological concept of Amrit — the divine nectar of immortality — and Vish, meaning poison. The game is a creative Indian twist on freeze tag that teaches children about cooperation, as the Amrit player must actively help teammates. It is widely played in schools across India and is especially popular in Gujarat and Rajasthan.",
  },

  // ── 15. Atya Patya ────────────────────────────────────────────────────────
  {
    id: "atya-patya",
    name: "Atya Patya",
    emoji: "🏅",
    minPlayers: 8,
    maxPlayers: 16,
    ageGroup: ["11-14", "mixed"],
    shortDescription:
      "A grid-based team game from Maharashtra where defenders guard lines and attackers score by crossing them.",
    rules: [
      "Draw a rectangular court divided by 6–7 parallel lines into horizontal strips.",
      "Divide into two teams: defenders and attackers.",
      "One defender stands on each parallel line and must keep one foot on the line at all times.",
      "Defenders try to tag attackers as they cross from one end of the court to the other.",
      "Attackers score a point for each line they successfully cross without being tagged.",
      "An attacker tagged by a defender is out for that round.",
      "If an attacker crosses all lines to the far end and returns, the whole team scores a bonus point.",
      "Teams swap roles after each round. The team with more points wins.",
    ],
    difficulty: "hard",
    energyLevel: "high",
    spaceRequired: "large",
    tags: ["team-sport", "strategy", "outdoor", "maharashtra", "competitive"],
    culturalOrigin:
      "Atya Patya is a traditional team sport of Maharashtra, believed to have originated in the Maratha warrior culture as a training exercise for speed and agility. The game was formalised with standard rules in the mid-20th century and is now a recognised sport in Maharashtra schools and the Khelo India programme. It was included in the Asian Games as a demonstration sport, showcasing India's rich heritage of indigenous team games.",
  },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

export function getAllGames(): Game[] {
  return GAMES;
}

export function getGameById(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}

export interface FilterOptions {
  difficulty?: string;
  energyLevel?: string;
  spaceRequired?: string;
  minPlayers?: number;
  search?: string;
}

export function filterGames(options: FilterOptions): Game[] {
  return GAMES.filter((game) => {
    if (options.difficulty && options.difficulty !== "all" && game.difficulty !== options.difficulty) return false;
    if (options.energyLevel && options.energyLevel !== "all" && game.energyLevel !== options.energyLevel) return false;
    if (options.spaceRequired && options.spaceRequired !== "all" && game.spaceRequired !== options.spaceRequired) return false;
    if (options.minPlayers && game.maxPlayers < options.minPlayers) return false;
    if (options.search) {
      const q = options.search.toLowerCase();
      if (!game.name.toLowerCase().includes(q) && !game.shortDescription.toLowerCase().includes(q) && !game.tags.some((t) => t.toLowerCase().includes(q))) return false;
    }
    return true;
  });
}

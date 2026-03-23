export type ToolCategory = "Selection" | "Games" | "Events" | "Creative" | "Utility"

export interface Tool {
  id: string
  name: string
  description: string
  category: ToolCategory
  icon: string
  path: string
}

export const tools: Tool[] = [
  {
    id: "rng",
    name: "Number Generator",
    description: "Truly random integer sets with advanced filtering and range controls.",
    category: "Selection",
    icon: "pin",
    path: "/tool/rng"
  },
  {
    id: "wheel-spinner",
    name: "Wheel Spinner",
    description: "High-stakes visual decision making with custom segments and weights.",
    category: "Games",
    icon: "progress_activity",
    path: "/tool/wheel-spinner"
  },
  {
    id: "tournament",
    name: "Tournament Gen",
    description: "Generate fair brackets for up to 256 players in single or double elimination.",
    category: "Events",
    icon: "trophy",
    path: "/tool/tournament"
  },
  {
    id: "giveaway-picker",
    name: "Giveaway Picker",
    description: "Social-ready random winner selection from lists or CSV uploads.",
    category: "Selection",
    icon: "redeem",
    path: "/tool/giveaway-picker"
  },
  {
    id: "dice-roller",
    name: "Dice Roller",
    description: "Physics-based 3D rolling for D&D, tabletop games, or quick decisions.",
    category: "Games",
    icon: "casino",
    path: "/tool/dice-roller"
  },
  {
    id: "decision-maker",
    name: "Decision Maker",
    description: "Overcome analysis paralysis with our smart logic weighted chooser.",
    category: "Creative",
    icon: "psychology_alt",
    path: "/tool/decision-maker"
  },
  {
    id: "coin-flip",
    name: "Coin Flip",
    description: "Heads or Tails? Flip a virtual coin.",
    category: "Selection",
    icon: "toll",
    path: "/tool/coin-flip"
  },
  {
    id: "name-picker",
    name: "Name Picker",
    description: "Randomly pick a winner from a list of names.",
    category: "Selection",
    icon: "groups",
    path: "/tool/name-picker"
  },
  {
    id: "team-generator",
    name: "Team Generator",
    description: "Split lists into perfectly balanced random teams.",
    category: "Events",
    icon: "safety_divider",
    path: "/tool/team-generator"
  },
  {
    id: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    description: "Play against pure randomness.",
    category: "Games",
    icon: "sports_esports",
    path: "/tool/rock-paper-scissors"
  },
  {
    id: "shuffle-list",
    name: "List Shuffler",
    description: "Randomize the order of any list of items.",
    category: "Utility",
    icon: "format_list_bulleted",
    path: "/tool/shuffle-list"
  }
]

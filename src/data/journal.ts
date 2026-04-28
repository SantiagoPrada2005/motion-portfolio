export interface JournalEntry {
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  category: string
  date: string
  author: string
}

const JOURNAL: JournalEntry[] = [
  {
    slug: 'art-of-joinery',
    title: 'The Art of Joinery',
    excerpt: 'In an age of fasteners and adhesives, a small workshop in Tuscany still cuts every joint by hand. We spent a week documenting their process.',
    content: 'There is a moment in the life of a joint — a fraction of a second — when the tenon meets the mortise and the two pieces of wood become one. It is silent, invisible to anyone not watching closely, and it either fits or it does not.\n\nIn the workshop of Maestro Antonio Bellini, forty kilometers east of Florence, this moment happens dozens of times a day. Bellini is seventy-three years old. He has been cutting joints since he was twelve.\n\n"It is not about precision," he tells us, wiping his hands on a rag that was once white. "Precision is the floor, not the ceiling. Any machine can be precise. The question is whether the joint breathes."\n\nBellini\'s workshop produces no more than sixty pieces a year. Each one is numbered and registered. He keeps a leather-bound ledger — begun by his grandfather in 1902 — that records every piece the family has ever made.\n\n"We do not compete with industry," he says. "Industry makes furniture for houses. We make furniture for homes. There is a difference."\n\nThe joinery techniques used in the workshop have changed little in a century. Dovetails are still marked with a knife, not a pencil. Mortises are still chopped with a chisel, not routed. The shoulder of every tenon is pared until it is so smooth that light reflects off it uniformly.\n\nWhy? Because a joint cut by a machine and a joint cut by a hand look different. Not in a way that a casual observer could name, but in a way that registers — in the weight of the piece, in the way light plays across its surfaces, in the knowledge that a person made it.',
    image: 'https://picsum.photos/seed/journal-joinery/1600/900',
    category: 'Craftsmanship',
    date: '2026-03-15',
    author: 'Sofia Bellini',
  },
  {
    slug: 'carrara-marble',
    title: 'Material Stories: Carrara Marble',
    excerpt: 'From quarry to showroom: tracing a single slab of Carrara marble through the mountains of Tuscany and into our workshop.',
    content: 'The Carrara marble basin stretches for fifteen kilometers along the Tuscan coast, its white peaks visible from the sea. For two thousand years, this mountain has supplied the stone that built empires — Michelangelo\'s David, the Pantheon\'s portico, the London Marble Arch.\n\nWe visited the Fantiscritti quarry, one of the oldest in the basin, to select slabs for our new Travertine Console. The quarry face is a wall of white that has been cut into terraces, each level exposing a different stratum of stone.\n\n"Our grandfathers worked this face by hand," says Matteo Conti, the quarry master. "They would cut blocks with a hand saw, six men pulling in rhythm. Now we use diamond wire. But the selection — that is still done by eye."\n\nConti walks the terraces with a spray bottle, wetting the stone to reveal its grain. He looks for three things: consistency of color, absence of micro-fractures, and something he calls "the life of the stone" — a quality he cannot articulate but knows when he sees it.\n\nFrom the quarry, the selected blocks travel to a finishing facility in Pietrasanta, where they are cut into slabs, honed, and sealed. The process takes six weeks. Each slab is photographed and catalogued so that its grain can be book-matched in the final piece.\n\n"Marble is not a surface material," Conti says. "It is a structural one. We forget this because we see it used as veneer. But a slab of marble, three centimeters thick, properly supported, will outlast the building it is placed in."',
    image: 'https://picsum.photos/seed/journal-marble/1600/900',
    category: 'Materials',
    date: '2026-02-28',
    author: 'Marco Valenti',
  },
  {
    slug: 'twelve-coats',
    title: 'Twelve Coats',
    excerpt: 'Why our lacquered furniture requires twelve separate coats of finish — and why no machine can do what a hand can.',
    content: 'The finishing room of our atelier is a space of almost surgical cleanliness. The air is filtered, the temperature is controlled to within two degrees, and the walls are lined with racks of pieces waiting for their next coat.\n\nTwelve coats. That is how many it takes.\n\nEach coat is applied by hand with a natural bristle brush. Each coat must cure for twenty-four hours. Between each coat, the surface is wet-sanded with progressively finer grits — 400, 600, 800, 1000, 1500, 2000 — until the surface feels like glass to the touch.\n\n"Why twelve?" we ask Marco, who has been finishing furniture for thirty-four years.\n\n"Because three looks like three," he says. "Five looks like five. Twelve looks like nothing at all."\n\nHis point is subtle but crucial. A lacquer finish that is too thin will not protect the wood. A finish that is too thick will look like plastic. The perfect finish — twelve coats, sanded and polished — is indistinguishable from the wood itself. You should not know it is there.\n\nThe process takes two weeks for a single piece. It cannot be rushed. If a coat is applied before the previous one has fully cured, the finish will cloud. If the sanding skips a grit, scratches will remain visible under the gloss.\n\n"Patience is not a virtue in this room," Marco says. "It is a requirement. You cannot fake patience. The wood knows."',
    image: 'https://picsum.photos/seed/journal-coats/1600/900',
    category: 'Process',
    date: '2026-02-10',
    author: 'Elena Rossi',
  },
  {
    slug: 'dialogue-with-wood',
    title: 'A Dialogue with Wood',
    excerpt: 'Master woodworker Elena Rossi on reading grain, honoring knots, and the humility of working with a living material.',
    content: '"Wood is not a material," Elena Rossi says, running her hand along a plank of wild oak. "It is a record of weather. Every ring is a year. Every knot is a branch that had to be shed. Every grain deviation is the tree reaching for light."\n\nRossi is our master woodworker, responsible for selecting and preparing every piece of timber that enters the atelier. She has been working with wood for forty years and can identify the species, origin, and approximate felling date of a board by its smell.\n\n"Most furniture design starts with a drawing," she explains. "The designer imagines a shape, and then finds wood to fit it. That is backwards. You should start with the wood — with what it wants to be — and design around that."\n\nShe selects each board by hand, rejecting as much as she accepts. She looks for grain patterns that flow harmoniously, for color consistency, for what she calls "the right weight" — a quality that correlates with density but is not identical to it.\n\n"A board that feels light in your hand," she says, "has lost something. Maybe it was cut too young. Maybe it was dried too fast. The good ones — they have a gravity to them."\n\nWhen Rossi finds a board she likes, she marks it with chalk and sets it aside for at least six months of acclimatization in our climate-controlled storage. Only then does it enter production.\n\n"People ask me if I ever run out of good wood," she says, laughing. "I tell them: the forest is not the problem. The problem is finding people who know how to listen to it."',
    image: 'https://picsum.photos/seed/journal-wood/1600/900',
    category: 'Heritage',
    date: '2026-01-22',
    author: 'Luca Fontana',
  },
]

export function getArticleBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL.find((a) => a.slug === slug)
}

export function getAdjacentArticles(slug: string): { prev: JournalEntry | null; next: JournalEntry | null } {
  const idx = JOURNAL.findIndex((a) => a.slug === slug)
  return {
    prev: idx > 0 ? JOURNAL[idx - 1] : null,
    next: idx < JOURNAL.length - 1 ? JOURNAL[idx + 1] : null,
  }
}

export default JOURNAL

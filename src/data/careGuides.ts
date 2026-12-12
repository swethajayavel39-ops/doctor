import { PlantCareGuideItem } from "../types";

export const CARE_GUIDES: PlantCareGuideItem[] = [
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    botanicalName: "Monstera deliciosa",
    category: "Indoor",
    difficulty: "Easy",
    description: "Famous for its natural perforated foliage, the Swiss Cheese plant brings an iconic tropical jungle vibe to any living space.",
    photoUrl: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
    light: "Bright, indirect light. Direct sunlight will scorch leaves, while deep shade slows fenestration.",
    water: "Water thoroughly when the top 2-3 inches of potting mix have dried out (roughly every 7-10 days).",
    humidity: "Prefers 60%+ humidity, but adapts well to normal home humidity (40-50%).",
    soil: "Well-aerated aroid potting mix containing perlite, orchid bark, and peat moss.",
    temperature: "65°F to 85°F (18°C - 29°C). Avoid temperatures below 55°F.",
    commonProblems: [
      { problem: "Yellowing lower leaves", solution: "Usually overwatering or poor drainage. Check root health and reduce watering frequency." },
      { problem: "Leaves lacking holes/splits", solution: "The plant is not getting sufficient light. Move closer to a bright, filtered window." },
      { problem: "Brown crispy edges", solution: "Low ambient humidity or underwatering. Mist or place near a pebble tray." }
    ],
    proTips: [
      "Wipe large leaves monthly with a damp microfiber cloth to remove dust and maximize light absorption.",
      "Insert a sturdy moss pole or coir stake to encourage massive vertical leaf growth."
    ]
  },
  {
    id: "snake-plant",
    name: "Snake Plant (Sansevieria)",
    botanicalName: "Dracaena trifasciata",
    category: "Indoor",
    difficulty: "Easy",
    description: "One of the most indestructible, air-purifying houseplants on earth. Features architectural, sword-like upright leaves with yellow margins.",
    photoUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&w=600&q=80",
    light: "Extremely versatile: flourishes in bright indirect light, yet tolerates low light effortlessly.",
    water: "Drought-tolerant. Water only when soil is 100% dry (every 2-4 weeks). Overwatering is the #1 killer.",
    humidity: "Low to average household humidity. No misting required.",
    soil: "Free-draining succulent or cactus mix with coarse sand or pumice.",
    temperature: "60°F to 85°F (15°C - 30°C). Protect from frost and icy winter windowpanes.",
    commonProblems: [
      { problem: "Mushy, soft, smelly leaf base", solution: "Severe root rot from overwatering. Cease watering immediately and repot in dry sandy soil." },
      { problem: "Wrinkled, dull leaves", solution: "Severe underwatering. Give a slow, thorough soak." }
    ],
    proTips: [
      "When in doubt, don't water. Snake plants store water in their thick rhizomes.",
      "Ideal plant for bedrooms and home offices with minimal natural lighting."
    ]
  },
  {
    id: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    botanicalName: "Ficus lyrata",
    category: "Indoor",
    difficulty: "Challenging",
    description: "Beloved for its enormous, violin-shaped leaves. Requires consistency and steady bright light to flourish without shedding.",
    photoUrl: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80",
    light: "Abundant bright, filtered indirect sunlight. Needs 4-6 hours of gentle morning sun.",
    water: "Consistent watering schedule: water deeply when top 2 inches dry. Drain all excess water.",
    humidity: "High humidity preferred (50-65%). Dislikes dry furnace heating and drafty doorways.",
    soil: "Rich, well-draining potting soil with bark and perlite, slightly acidic (pH 6.0 - 6.5).",
    temperature: "65°F to 75°F (18°C - 24°C). Highly sensitive to sudden cold temperature drops.",
    commonProblems: [
      { problem: "Sudden leaf dropping", solution: "Drafts, moving the plant's location, or improper watering. Keep position stable." },
      { problem: "Brown spots in the center of leaves", solution: "Fungal infection triggered by sitting in stagnant root water. Check pot drainage holes." }
    ],
    proTips: [
      "Do not relocate your Fiddle Leaf Fig once it adjusts to a spot. It thrives on stability.",
      "Gently shake the trunk weekly to simulate outdoor wind, strengthening the central stem."
    ]
  },
  {
    id: "pothos",
    name: "Golden Pothos",
    botanicalName: "Epipremnum aureum",
    category: "Indoor",
    difficulty: "Easy",
    description: "A fast-growing cascading trailing vine with variegated heart-shaped leaves that can climb or drape gracefully.",
    photoUrl: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
    light: "Low to bright indirect light. Brighter light enhances vibrant golden variegation.",
    water: "Allow the top half of soil to dry out between waterings (about once a week).",
    humidity: "Tolerates dry air; grows faster in moderate humidity.",
    soil: "Standard lightweight indoor potting mix with good drainage.",
    temperature: "60°F to 85°F (15°C - 30°C).",
    commonProblems: [
      { problem: "Drooping, wilted vines", solution: "Thirsty plant! Give a thorough watering and it will perk right back up in hours." },
      { problem: "Loss of variegated yellow marbling", solution: "Needs more indirect light. Move closer to ambient window light." }
    ],
    proTips: [
      "Prune long leggy vines regularly to stimulate bushy growth near the top of the pot.",
      "Easy to propagate in jars of water from simple stem cuttings with a leaf node."
    ]
  },
  {
    id: "peace-lily",
    name: "Peace Lily",
    botanicalName: "Spathiphyllum",
    category: "Flowering",
    difficulty: "Easy",
    description: "Stately plant with deep green glossy leaves and pure white spathe blooms. Serves as an expressive plant that dramatically signals when it needs water.",
    photoUrl: "https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&w=600&q=80",
    light: "Low to medium indirect light. Direct sunlight quickly scorches leaves.",
    water: "Keep soil evenly moist but never waterlogged. It will dramatically droop when thirsty.",
    humidity: "Loves high humidity (50-70%). Excellent plant for bathrooms.",
    soil: "Rich, loose organic potting mix with perlite and peat.",
    temperature: "65°F to 80°F (18°C - 27°C). Protect from drafts below 55°F.",
    commonProblems: [
      { problem: "Brown, crunchy leaf tips", solution: "Sensitive to tap water chemicals (fluoride/chlorine). Use filtered or rainwater." },
      { problem: "No white blooms appearing", solution: "Insufficient indirect light. Move to a brighter location." }
    ],
    proTips: [
      "Flush soil every few months with filtered water to wash out residual fertilizer salts.",
      "Remove spent brown flowers at the base of the stem to encourage fresh new blooms."
    ]
  },
  {
    id: "tomato",
    name: "Garden Tomato",
    botanicalName: "Solanum lycopersicum",
    category: "Vegetables",
    difficulty: "Moderate",
    description: "The crown jewel of the kitchen vegetable garden. Produces juicy, aromatic fruits when supplied with warm sun and steady nourishment.",
    photoUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80",
    light: "Full sun: requires minimum 6 to 8 hours of direct unfiltered sunlight daily.",
    water: "Deep, regular watering (1-2 inches per week). Water soil directly, never soak the foliage.",
    humidity: "Moderate. Dense stagnant humidity can encourage early/late blight fungal spores.",
    soil: "Deep, rich, fertile loamy soil rich in compost, pH 6.2 - 6.8.",
    temperature: "Daytime 70°F - 85°F (21°C - 29°C), nighttime 60°F - 70°F.",
    commonProblems: [
      { problem: "Blossom end rot (black sunken fruit bottoms)", solution: "Calcium deficiency triggered by irregular watering. Water evenly and add garden lime." },
      { problem: "Concentric brown spots on lower leaves", solution: "Early blight. Prune lower foliage and mulch soil surface to prevent spore splash." }
    ],
    proTips: [
      "Prune bottom 10-12 inches of suckers to maintain pristine airflow above ground level.",
      "Mulch with straw or shredded leaves to maintain root moisture and prevent fungal splash."
    ]
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    botanicalName: "Aloe barbadensis Miller",
    category: "Succulents",
    difficulty: "Easy",
    description: "Renowned medicinal succulent with thick, serrated gel-filled spears used for centuries to soothe skin burns and cuts.",
    photoUrl: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80",
    light: "Bright direct to bright indirect sunlight (minimum 6 hours daily).",
    water: "Water deeply but infrequently. Allow potting soil to dry completely (every 2-3 weeks).",
    humidity: "Low humidity. Avoid high-moisture terrariums or humid bathrooms.",
    soil: "Cactus or succulent gritty blend with pumice, perlite, and coarse sand.",
    temperature: "55°F to 80°F (13°C - 27°C). Frost tender; protect from freezing cold.",
    commonProblems: [
      { problem: "Pale brown, sunken, translucent leaves", solution: "Overwatering and root decay. Remove from wet soil, trim rotted roots, repot into dry gravel mix." },
      { problem: "Thin, curled, concave leaf blades", solution: "Severe dehydration. Give a deep soaking until water drains freely." }
    ],
    proTips: [
      "Always pot Aloe in terracotta with large drainage holes for rapid soil drying.",
      "Harvest outer mature spears at the base when you need soothing topical gel."
    ]
  },
  {
    id: "rose",
    name: "Hybrid Tea Rose",
    botanicalName: "Rosa rubiginosa",
    category: "Outdoor",
    difficulty: "Moderate",
    description: "Classic garden royalty with fragrant blossoms, velvety petals, and vibrant blooms from late spring through autumn.",
    photoUrl: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80",
    light: "Full sun: minimum 6 hours of morning direct sun to dry dew and stimulate buds.",
    water: "Deep root soaking 1-2 times weekly. Never spray flowers or foliage directly.",
    humidity: "Moderate with open breezy airflow to thwart fungal mildew and black spot.",
    soil: "Rich, well-aerated organic loam with compost and aged manure, pH 6.5.",
    temperature: "Hardy in USDA zones 4-9. Mulch heavily in late autumn for winter dormancy.",
    commonProblems: [
      { problem: "Black spots with yellowing leaf halos", solution: "Black spot fungal infection. Prune diseased leaves and spray organic copper or sulfur fungicide." },
      { problem: "White talc-like powdery residue", solution: "Powdery mildew. Increase sunlight, prune crowded interior canes, apply baking soda or milk spray." }
    ],
    proTips: [
      "Prune canes at a 45-degree angle 1/4 inch above an outward-facing bud in early spring.",
      "Deadhead wilted flowers continuously to redirect plant energy into fresh bud production."
    ]
  }
];

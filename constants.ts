import { Question } from './types';

export const QUESTION_SETS: Question[] = [
  {
    id: "outfit_self",
    text: "Which first-date outfit feels most like you?",
    choices: [
      {
        id: "dressy",
        label: "👗 Dressed to impress – nice dress/blazer, shoes, accessories.",
        tags: ["dressy", "polished", "effortful"]
      },
      {
        id: "casual",
        label: "👖 Cute casual – jeans, nice top, clean sneakers/boots.",
        tags: ["casual", "balanced"]
      },
      {
        id: "comfy",
        label: "🩳 Comfy cozy – leggings/joggers, hoodie, super relaxed.",
        tags: ["comfy", "low_key", "chill"]
      }
    ]
  },
  {
    id: "outfit_preference",
    text: "What do you prefer your date to wear on a first date?",
    choices: [
      {
        id: "likes_dressy",
        label: "I love when they dress up a bit.",
        tags: ["likes_dressy"]
      },
      {
        id: "likes_casual",
        label: "Casual is perfect, just look clean.",
        tags: ["likes_casual"]
      },
      {
        id: "likes_comfy",
        label: "Total comfort — hoodie & sneakers is my language.",
        tags: ["likes_comfy"]
      },
      {
        id: "likes_confidence",
        label: "Anything’s fine as long as they’re confident.",
        tags: ["values_confidence"]
      }
    ]
  },
  {
    id: "weekend_vibe",
    text: "It's Saturday morning with no plans. What's the move?",
    choices: [
      {
        id: "chill_home",
        label: "Slow morning, coffee in bed, maybe a nap later. Total chill.",
        tags: ["homebody", "relaxed", "low_energy"]
      },
      {
        id: "active_out",
        label: "Hitting the gym, a hike, or exploring the city early.",
        tags: ["active", "outdoorsy", "high_energy"]
      },
      {
        id: "social_brunch",
        label: "Bottomless brunch with friends, then seeing where the day goes.",
        tags: ["social", "extrovert", "party_vibes"]
      },
      {
        id: "productive",
        label: "Errands, cleaning, meal prep. Getting life organized.",
        tags: ["organized", "productive", "responsible"]
      }
    ]
  },
  {
    id: "travel_style",
    text: "You're planning a vacation. What's the priority?",
    choices: [
      {
        id: "relaxing",
        label: "Beach, pool, spa. I want to do absolutely nothing.",
        tags: ["chill_travel", "luxury_travel"]
      },
      {
        id: "adventure",
        label: "Hiking, activities, exploring off the beaten path.",
        tags: ["adventurous", "active_travel"]
      },
      {
        id: "cultural",
        label: "Museums, history, and hitting every landmark.",
        tags: ["cultural", "intellectual"]
      },
      {
        id: "foodie",
        label: "My itinerary is just a list of restaurants and bars.",
        tags: ["foodie", "hedonist"]
      }
    ]
  },
  {
    id: "social_battery",
    text: "You're at a house party. Where can we find you?",
    choices: [
      {
        id: "center_stage",
        label: "In the middle of the room, keeping the energy up.",
        tags: ["extrovert", "life_of_party"]
      },
      {
        id: "kitchen_talks",
        label: "In the kitchen having a deep conversation with one person.",
        tags: ["connector", "deep_talker", "intimate"]
      },
      {
        id: "pet_corner",
        label: "Petting the host's dog in the corner.",
        tags: ["introvert", "animal_lover"]
      },
      {
        id: "stayed_home",
        label: "I probably stayed home, honestly.",
        tags: ["homebody", "jomo"]
      }
    ]
  },
  {
    id: "planning_style",
    text: "Planning a road trip: What's your style?",
    choices: [
      {
        id: "planner",
        label: "Spreadsheet with stops, times, and confirmations.",
        tags: ["planner", "organized", "type_a"]
      },
      {
        id: "flexible",
        label: "I have a destination, we'll figure out the rest on the way.",
        tags: ["balanced", "flexible"]
      },
      {
        id: "spontaneous",
        label: "Just start driving and see where the wind takes us.",
        tags: ["spontaneous", "adventurous", "go_with_flow"]
      }
    ]
  },
  {
    id: "love_language",
    text: "What makes you feel most appreciated?",
    choices: [
      {
        id: "words",
        label: "Hearing 'I'm proud of you' or sincere compliments.",
        tags: ["words_affirmation", "verbal"]
      },
      {
        id: "acts",
        label: "Them taking out the trash or fixing something without asking.",
        tags: ["acts_service", "practical_love"]
      },
      {
        id: "gifts",
        label: "A thoughtful little gift picked up because it reminded them of me.",
        tags: ["gifts", "thoughtful"]
      },
      {
        id: "touch_time",
        label: "Cuddling on the couch with phones away.",
        tags: ["physical_touch", "quality_time", "intimacy"]
      }
    ]
  },
  {
    id: "conflict_style",
    text: "We disagree on something. How do we handle it?",
    choices: [
      {
        id: "talk_now",
        label: "Talk it out immediately, I don't want to go to bed angry.",
        tags: ["direct", "communicator"]
      },
      {
        id: "cool_down",
        label: "Take a beat to cool down, then discuss it logically.",
        tags: ["processor", "calm", "logical"]
      },
      {
        id: "blow_over",
        label: "Let it blow over, it's usually not a big deal.",
        tags: ["laid_back", "conflict_avoidant"]
      }
    ]
  },
  {
    id: "cooking_habits",
    text: "How do you feel about cooking?",
    choices: [
      {
        id: "love_cooking",
        label: "I love it, it's my creative outlet.",
        tags: ["domestic", "creative", "cook"]
      },
      {
        id: "utilitarian",
        label: "I cook to survive. Simple meals only.",
        tags: ["practical", "low_maintenance"]
      },
      {
        id: "takeout_king",
        label: "My oven is for storage. Uber Eats is my best friend.",
        tags: ["convenience", "city_life"]
      },
      {
        id: "partner_cooks",
        label: "I'll do the dishes if you do the cooking.",
        tags: ["cooperative", "team_player"]
      }
    ]
  },
  {
    id: "pet_preference",
    text: "Where do you stand on pets?",
    choices: [
      {
        id: "dog_lover",
        label: "Dogs are life. Must love dogs.",
        tags: ["dog_person"]
      },
      {
        id: "cat_lover",
        label: "Cats are the superior species.",
        tags: ["cat_person"]
      },
      {
        id: "no_pets",
        label: "I prefer a pet-free home (allergies or lifestyle).",
        tags: ["pet_free"]
      },
      {
        id: "zoo",
        label: "I love all animals, the more the merrier.",
        tags: ["animal_lover"]
      }
    ]
  },
  {
    id: "communication_style",
    text: "How are you with texting?",
    choices: [
      {
        id: "texter",
        label: "I reply instantly and love a good banter.",
        tags: ["communicative", "high_contact"]
      },
      {
        id: "bad_texter",
        label: "I see it, reply in my head, and forget for 3 days.",
        tags: ["low_contact", "independent"]
      },
      {
        id: "caller",
        label: "Just call me. Texting is tedious.",
        tags: ["old_school", "direct"]
      },
      {
        id: "practical",
        label: "Logistics only. Let's talk in person.",
        tags: ["in_person", "quality_time"]
      }
    ]
  },
  {
    id: "chronotype",
    text: "Are you an early bird or night owl?",
    choices: [
      {
        id: "early_bird",
        label: "Up with the sun, seizing the day.",
        tags: ["morning_person", "disciplined"]
      },
      {
        id: "night_owl",
        label: "My brain turns on at 10 PM.",
        tags: ["night_owl", "creative"]
      },
      {
        id: "adaptable",
        label: "I can do both, depends on what's happening.",
        tags: ["flexible", "adaptable"]
      }
    ]
  },
  {
    id: "hat_preference",
    text: "How do you feel about a baseball cap on a first date?",
    choices: [
      {
        id: "love_hat",
        label: "Love it, super cute.",
        tags: ["pro_hat_strong", "likes_sporty"]
      },
      {
        id: "fine_hat",
        label: "Totally fine, doesn’t matter.",
        tags: ["pro_hat"]
      },
      {
        id: "day_hat",
        label: "Maybe for a daytime date, not at night.",
        tags: ["hat_context_ok"]
      },
      {
        id: "no_hat",
        label: "Turnoff for me on a first date.",
        tags: ["hat_turnoff"]
      }
    ]
  },
  {
    id: "money_conversation",
    text: "How do you feel about talking about money on dates?",
    choices: [
      {
        id: "money_early",
        label: "I don’t mind talking about money early on.",
        tags: ["money_open"]
      },
      {
        id: "money_later",
        label: "Let’s get to know each other first, money later.",
        tags: ["money_private"]
      },
      {
        id: "money_never",
        label: "I’d rather not talk about money at all on a date.",
        tags: ["money_avoid"]
      }
    ]
  },
  {
    id: "money_style",
    text: "Which sounds most like you around money?",
    choices: [
      {
        id: "budgeter",
        label: "I budget and try to save, I’m responsible.",
        tags: ["budgeter", "financially_mindful"]
      },
      {
        id: "payoff",
        label: "I’m in my ‘pay off debt / get it together’ era.",
        tags: ["improving_finances"]
      },
      {
        id: "comfort",
        label: "I’m comfortable and focus more on experiences than numbers.",
        tags: ["financially_stable", "experience_focused"]
      },
      {
        id: "winging",
        label: "I don’t really have a money system; I’m winging it.",
        tags: ["spontaneous_money"]
      }
    ]
  },
  {
    id: "investing",
    text: "Do you invest?",
    choices: [
      {
        id: "investor",
        label: "Yes — I have investments or retirement set up.",
        tags: ["investor"]
      },
      {
        id: "dabble",
        label: "A little — I’ve dabbled or started learning.",
        tags: ["investing_curious"]
      },
      {
        id: "want_to",
        label: "Not yet — I want to, but haven’t started.",
        tags: ["investing_aspiring"]
      },
      {
        id: "no_invest",
        label: "Nope — doesn’t interest me right now.",
        tags: ["non_investor"]
      }
    ]
  },
  {
    id: "bitcoin",
    text: "Bitcoin / crypto check:",
    choices: [
      {
        id: "crypto_invest",
        label: "I invest or have invested in crypto.",
        tags: ["crypto_friendly"]
      },
      {
        id: "crypto_avoid",
        label: "I know what it is but don’t touch it.",
        tags: ["crypto_skeptic"]
      },
      {
        id: "crypto_kinda",
        label: "I kinda know what it is but not really.",
        tags: ["crypto_curious"]
      },
      {
        id: "crypto_noidea",
        label: "No idea what that is and I’m okay with that.",
        tags: ["crypto_agnostic"]
      }
    ]
  },
  {
    id: "spending_style",
    text: "How do you prefer to handle paying on dates (in general)?",
    choices: [
      {
        id: "split",
        label: "Let’s split, keep it fair.",
        tags: ["likes_splitting"]
      },
      {
        id: "payer_if_asks",
        label: "I’m happy to pay if I asked you out.",
        tags: ["initiator_payer"]
      },
      {
        id: "prefers_offer",
        label: "I prefer my date offers to pay, at least the first time.",
        tags: ["values_traditional"]
      },
      {
        id: "take_turns",
        label: "I like to take turns over time.",
        tags: ["fairness_over_time"]
      }
    ]
  }
];

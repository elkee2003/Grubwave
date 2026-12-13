// This model is NOT for selling food.
// It powers the creator's social content such as:
// - Live announcements
// - Recipe tips
// - Behind the scenes
// - Kitchen tours
// - Equipment showcases
// - Q&A
// - General updates

export const posts = [
  {
    id: "post_001",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    creatorId: "creator_001",

    //-----------------------------------------
    // Content
    //-----------------------------------------

    category: "LIVE_ANNOUNCEMENT",
    // LIVE_ANNOUNCEMENT
    // TIP
    // BEHIND_THE_SCENES
    // EQUIPMENT
    // QNA
    // GENERAL

    title: "Cooking Live at 6PM 🍔",

    caption:
      "Join me tonight as we make my signature Smash Burger from scratch! Bring your questions because I'll be answering them live.",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [
      {
        id: "media_001",

        type: "IMAGE",

        url: "https://images.unsplash.com/photo-1556911220-bff31c812dba",
      },
    ],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    likes: 1284,

    comments: 142,

    shares: 51,

    liked: false,

    saved: false,

    //-----------------------------------------
    // Visibility
    //-----------------------------------------

    visibility: "PUBLIC",

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-10T09:30:00Z",
  },

  {
    id: "post_002",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    creatorId: "creator_001",

    //-----------------------------------------
    // Content
    //-----------------------------------------

    category: "TIP",

    title: "The Secret to Crispy Fries 🍟",

    caption:
      "The biggest mistake people make is frying at the wrong temperature. Here's how I get mine perfectly crispy every time.",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [
      {
        id: "media_002",

        type: "VIDEO",

        url: "https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-modern-kitchen-42573-large.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      },
    ],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    likes: 2435,

    comments: 201,

    shares: 98,

    liked: true,

    saved: false,

    //-----------------------------------------
    // Visibility
    //-----------------------------------------

    visibility: "PUBLIC",

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-09T15:00:00Z",
  },

  {
    id: "post_003",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    creatorId: "creator_001",

    //-----------------------------------------
    // Content
    //-----------------------------------------

    category: "BEHIND_THE_SCENES",

    title: "Morning Kitchen Prep ☀️",

    caption:
      "Every day starts with fresh ingredients. Here's what happens before the first order comes in.",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [
      {
        id: "media_003",

        type: "IMAGE",

        url: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0",
      },
      {
        id: "media_004",

        type: "IMAGE",

        url: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c",
      },
    ],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    likes: 632,

    comments: 28,

    shares: 12,

    liked: false,

    saved: true,

    //-----------------------------------------
    // Visibility
    //-----------------------------------------

    visibility: "PUBLIC",

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-10T08:15:00Z",
  },

  {
    id: "post_004",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    creatorId: "creator_001",

    //-----------------------------------------
    // Content
    //-----------------------------------------

    category: "QNA",

    title: "Ask Me Anything 👨‍🍳",

    caption:
      "Have a cooking question? Drop it below and I'll answer the best ones tomorrow!",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    likes: 389,

    comments: 94,

    shares: 17,

    liked: false,

    saved: false,

    //-----------------------------------------
    // Visibility
    //-----------------------------------------

    visibility: "PUBLIC",

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-08T19:00:00Z",
  },

  {
    id: "post_005",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    creatorId: "creator_001",

    //-----------------------------------------
    // Content
    //-----------------------------------------

    category: "GENERAL",

    title: "100,000 Followers! ❤️",

    caption:
      "We just hit 100k followers! Thank you for every order, comment and share. This community means everything to me.",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [
      {
        id: "media_005",

        type: "VIDEO",

        url: "https://assets.mixkit.co/videos/preview/mixkit-happy-chef-celebrating-success-43148-large.mp4",

        thumbnail: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
      },
    ],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    likes: 7421,

    comments: 684,

    shares: 491,

    liked: true,

    saved: true,

    //-----------------------------------------
    // Visibility
    //-----------------------------------------

    visibility: "PUBLIC",

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-11T18:10:00Z",
  },
];

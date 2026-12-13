export const reviews = [
  {
    id: "review_001",

    //-----------------------------------------
    // Relationships
    //-----------------------------------------

    orderId: "order_001",

    listingId: "listing_001",

    creatorId: "creator_001",

    userId: "user_001",

    //-----------------------------------------
    // Review
    //-----------------------------------------

    rating: 5,

    review:
      "One of the best burgers I've had. Fresh, juicy and arrived hot. Packaging was excellent and delivery was fast.",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    images: [],

    //-----------------------------------------
    // Social
    //-----------------------------------------

    helpfulCount: 14,

    //-----------------------------------------
    // Creator Reply
    //-----------------------------------------

    creatorReply: {
      replied: true,

      message: "Thank you so much for your support! ❤️",

      repliedAt: "2026-07-10T15:00:00Z",
    },

    //-----------------------------------------
    // Dates
    //-----------------------------------------

    createdAt: "2026-07-10T14:40:00Z",
  },

  {
    id: "review_002",

    orderId: "order_002",

    listingId: "listing_002",

    creatorId: "creator_002",

    userId: "user_002",

    rating: 4,

    review:
      "The Jollof Rice was really delicious. I only wish there was a little more chicken.",

    images: [],

    helpfulCount: 8,

    creatorReply: {
      replied: false,

      message: "",

      repliedAt: null,
    },

    createdAt: "2026-07-09T18:20:00Z",
  },

  {
    id: "review_003",

    orderId: "order_003",

    listingId: "listing_003",

    creatorId: "creator_003",

    userId: "user_003",

    rating: 5,

    review:
      "Soft, rich and not overly sweet. Easily one of the best cakes I've ordered this year.",

    images: [],

    helpfulCount: 22,

    creatorReply: {
      replied: true,

      message: "Can't wait to bake for you again! 🍰",

      repliedAt: "2026-07-08T20:00:00Z",
    },

    createdAt: "2026-07-08T19:30:00Z",
  },
];

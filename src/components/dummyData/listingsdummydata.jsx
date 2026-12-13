export const listings = [
  {
    id: "listing_001",

    creatorId: "creator_001",

    //-----------------------------------------
    // Basic Information
    //-----------------------------------------

    title: "Signature Smash Burger",

    shortDescription: "Juicy double beef burger with cheddar cheese.",

    description:
      "Our signature smash burger features two seasoned beef patties, melted cheddar cheese, caramelized onions, fresh lettuce, tomatoes, pickles and homemade burger sauce on a toasted brioche bun.",

    category: "Burger",

    subCategory: "Beef Burger",

    //-----------------------------------------
    // Pricing
    //-----------------------------------------

    price: 4500,

    currency: "NGN",

    //-----------------------------------------
    // Media
    //-----------------------------------------

    media: [
      {
        id: "media_001",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      },

      {
        id: "media_002",

        type: "image",

        url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      },

      {
        id: "media_003",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",

        thumbnail: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      },

      {
        id: "media_004",

        type: "image",

        url: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      },
    ],

    //-----------------------------------------
    // Food Details
    //-----------------------------------------

    ingredients: [
      "Beef Patty",
      "Cheddar Cheese",
      "Brioche Bun",
      "Lettuce",
      "Tomato",
      "Pickles",
      "Caramelized Onions",
      "Burger Sauce",
    ],

    allergens: ["Gluten", "Milk", "Eggs"],

    badges: ["Spicy", "Limited Edition", "Best Seller"],

    nutrition: {
      calories: 820,
      protein: "42g",
      carbs: "48g",
      fat: "45g",
    },

    prepTime: 20,

    servingSize: "1 Burger",

    quantityUnit: "Piece",

    tags: ["Burger", "Lunch", "Comfort Food", "Beef"],

    likes: 12432,

    comments: 842,

    shares: 1251,

    saves: 2140,

    views: 345981,

    isPublished: true,

    isActive: true,

    createdAt: "2026-07-01T12:30:00Z",

    updatedAt: "2026-07-10T10:20:00Z",
  },

  {
    id: "listing_002",

    creatorId: "creator_002",

    title: "Party Jollof Rice & Chicken",

    shortDescription: "Smoky Nigerian party jollof with grilled chicken.",

    description:
      "Authentic Nigerian party jollof rice served with grilled chicken and fried plantain.",

    category: "Rice",

    subCategory: "Nigerian Rice",

    price: 5200,

    currency: "NGN",

    media: [
      {
        id: "media_005",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19",
      },

      {
        id: "media_006",

        type: "image",

        url: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
      },

      {
        id: "media_007",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1516684732162-798a0062be99",
      },

      {
        id: "media_008",

        type: "image",

        url: "https://images.unsplash.com/photo-1516684732162-798a0062be99",
      },
    ],

    ingredients: [
      "Long Grain Rice",
      "Chicken",
      "Tomatoes",
      "Pepper",
      "Onions",
      "Vegetable Oil",
      "Seasoning",
      "Plantain",
    ],

    allergens: [],

    badges: ["Vegetarian", "Organic", "Chef's Special"],
    nutrition: {
      calories: 980,
      protein: "48g",
      carbs: "92g",
      fat: "30g",
    },

    prepTime: 30,

    servingSize: "1 Plate",

    quantityUnit: "Plate",

    tags: ["Rice", "Chicken", "Lunch", "Dinner"],

    likes: 24562,

    comments: 1324,

    shares: 2301,

    saves: 4281,

    views: 612450,

    isPublished: true,

    isActive: true,

    createdAt: "2026-07-02T14:00:00Z",

    updatedAt: "2026-07-10T12:10:00Z",
  },

  {
    id: "listing_003",

    creatorId: "creator_003",

    title: "Chocolate Fudge Cake",

    shortDescription: "Rich layered chocolate cake.",

    description:
      "Soft chocolate sponge layered with dark chocolate ganache and finished with premium cocoa.",

    category: "Dessert",

    subCategory: "Cake",

    price: 3800,

    currency: "NGN",

    media: [
      {
        id: "media_009",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      },

      {
        id: "media_010",

        type: "image",

        url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      },

      {
        id: "media_011",

        type: "video",

        url: "https://samplelib.com/lib/preview/mp4/sample-20s.mp4",

        thumbnail:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777",
      },

      {
        id: "media_012",

        type: "image",

        url: "https://images.unsplash.com/photo-1488477181946-6428a0291777",
      },
    ],

    ingredients: [
      "Flour",
      "Eggs",
      "Butter",
      "Milk",
      "Sugar",
      "Cocoa Powder",
      "Dark Chocolate",
    ],

    allergens: ["Gluten", "Milk", "Eggs"],

    badges: ["Halal", "Nut Free", "High Protein"],

    nutrition: {
      calories: 640,
      protein: "8g",
      carbs: "72g",
      fat: "34g",
    },

    prepTime: 15,

    servingSize: "1 Slice",

    quantityUnit: "Slice",

    tags: ["Cake", "Dessert", "Chocolate"],

    likes: 8945,

    comments: 342,

    shares: 522,

    saves: 1310,

    views: 152420,

    isPublished: true,

    isActive: true,

    createdAt: "2026-07-03T10:00:00Z",

    updatedAt: "2026-07-10T09:45:00Z",
  },
];

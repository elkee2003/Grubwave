export const orders = [
  {
    id: "order_001",

    orderNumber: "FD-102384",

    userId: "user_001",

    creatorId: "creator_001",

    status: "PREPARING",

    items: [
      {
        listing_001: "listing_001",

        title: "Signature Smash Burger",

        quantity: 2,

        unitPrice: 4500,

        total: 9000,
      },
    ],

    subtotal: 9000,

    deliveryFee: 1200,

    serviceFee: 300,

    total: 10500,

    paymentStatus: "PAID",

    paymentMethod: "Card",

    estimatedDelivery: "25 mins",

    createdAt: "2026-07-10T12:05:00Z",
  },
];

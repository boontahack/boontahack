import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.message.deleteMany();
  await prisma.conversationParticipant.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.review.deleteMany();
  await prisma.rental.deleteMany();
  await prisma.listingImage.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Sarah Mitchell",
        email: "sarah@example.com",
        passwordHash,
        bio: "Avid hiker and rock climber based in Colorado. Love sharing my gear with fellow adventurers!",
        location: "Boulder, CO",
        image: "/images/avatars/sarah.jpg",
      },
    }),
    prisma.user.create({
      data: {
        name: "Jake Thompson",
        email: "jake@example.com",
        passwordHash,
        bio: "Weekend warrior and camping enthusiast. I've got more gear than I can use!",
        location: "Portland, OR",
        image: "/images/avatars/jake.jpg",
      },
    }),
    prisma.user.create({
      data: {
        name: "Maria Garcia",
        email: "maria@example.com",
        passwordHash,
        bio: "Kayaker and winter sports lover. Let's get outdoors!",
        location: "Seattle, WA",
        image: "/images/avatars/maria.jpg",
      },
    }),
    prisma.user.create({
      data: {
        name: "Alex Chen",
        email: "alex@example.com",
        passwordHash,
        bio: "Mountain biker and trail runner. My garage is basically an outdoor shop.",
        location: "Denver, CO",
        image: "/images/avatars/alex.jpg",
      },
    }),
    prisma.user.create({
      data: {
        name: "Emma Wilson",
        email: "emma@example.com",
        passwordHash,
        bio: "Ski instructor and backcountry enthusiast. Gear nerd since day one.",
        location: "Park City, UT",
        image: "/images/avatars/emma.jpg",
      },
    }),
  ]);

  const [sarah, jake, maria, alex, emma] = users;

  // Create listings
  const listings = await Promise.all([
    // Camping
    prisma.listing.create({
      data: {
        title: "REI Co-op Half Dome 2 Plus Tent",
        description:
          "Spacious 2-person tent perfect for backpacking. Easy setup with color-coded poles. Great ventilation and full rain fly included. Used for only 5 trips.",
        pricePerDay: 15,
        category: "camping",
        condition: "like-new",
        location: "Boulder, CO",
        ownerId: sarah.id,
        images: {
          create: [
            { url: "/images/gear/tent-1.jpg", order: 0 },
            { url: "/images/gear/tent-2.jpg", order: 1 },
          ],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Yeti Tundra 45 Cooler",
        description:
          "Bear-proof hard cooler that keeps ice for days. Perfect for car camping or base camp. Holds enough food and drinks for a long weekend.",
        pricePerDay: 12,
        category: "camping",
        condition: "good",
        location: "Portland, OR",
        ownerId: jake.id,
        images: {
          create: [{ url: "/images/gear/cooler-1.jpg", order: 0 }],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "MSR WhisperLite Stove + Cookset",
        description:
          "Reliable backpacking stove with fuel bottle and complete cook set (2 pots, pan, utensils). Burns white gas or unleaded.",
        pricePerDay: 8,
        category: "camping",
        condition: "good",
        location: "Denver, CO",
        ownerId: alex.id,
        images: {
          create: [{ url: "/images/gear/stove-1.jpg", order: 0 }],
        },
      },
    }),

    // Climbing
    prisma.listing.create({
      data: {
        title: "Black Diamond Climbing Harness",
        description:
          "Comfortable all-around climbing harness, size medium. 4 gear loops, adjustable leg loops. Great for sport and trad climbing.",
        pricePerDay: 10,
        category: "climbing",
        condition: "good",
        location: "Boulder, CO",
        ownerId: sarah.id,
        images: {
          create: [{ url: "/images/gear/harness-1.jpg", order: 0 }],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "60m Dynamic Climbing Rope",
        description:
          "Sterling Evolution Velocity 9.8mm x 60m. Dry treated. Low fall count, well maintained. Comes with rope bag.",
        pricePerDay: 18,
        category: "climbing",
        condition: "good",
        location: "Boulder, CO",
        ownerId: sarah.id,
        images: {
          create: [{ url: "/images/gear/rope-1.jpg", order: 0 }],
        },
      },
    }),

    // Cycling
    prisma.listing.create({
      data: {
        title: "Santa Cruz Tallboy Mountain Bike",
        description:
          "Full suspension 29er trail bike, size large. Fox 34 fork, SRAM GX Eagle. Well maintained, rides like a dream on singletrack.",
        pricePerDay: 45,
        category: "cycling",
        condition: "good",
        location: "Denver, CO",
        ownerId: alex.id,
        images: {
          create: [
            { url: "/images/gear/mtb-1.jpg", order: 0 },
            { url: "/images/gear/mtb-2.jpg", order: 1 },
          ],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Thule Bike Rack (Hitch Mount, 4 bikes)",
        description:
          "Platform-style hitch mount bike rack. Fits 2-inch receivers. Tilts down for trunk access. Carries up to 4 bikes.",
        pricePerDay: 15,
        category: "cycling",
        condition: "like-new",
        location: "Portland, OR",
        ownerId: jake.id,
        images: {
          create: [{ url: "/images/gear/bikerack-1.jpg", order: 0 }],
        },
      },
    }),

    // Water
    prisma.listing.create({
      data: {
        title: "Inflatable Stand-Up Paddleboard",
        description:
          "10'6\" all-around SUP with pump, paddle, and carry bag. Great for lakes and calm rivers. Holds up to 250 lbs.",
        pricePerDay: 25,
        category: "water",
        condition: "like-new",
        location: "Seattle, WA",
        ownerId: maria.id,
        images: {
          create: [
            { url: "/images/gear/sup-1.jpg", order: 0 },
            { url: "/images/gear/sup-2.jpg", order: 1 },
          ],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Perception Pescador Kayak",
        description:
          "Sit-on-top fishing kayak, 12 feet. Stable platform with rod holders and storage. Includes paddle and PFD.",
        pricePerDay: 30,
        category: "water",
        condition: "good",
        location: "Seattle, WA",
        ownerId: maria.id,
        images: {
          create: [{ url: "/images/gear/kayak-1.jpg", order: 0 }],
        },
      },
    }),

    // Winter
    prisma.listing.create({
      data: {
        title: "Volkl Blaze 86 Ski Package",
        description:
          "All-mountain ski setup: 172cm Volkl Blaze 86 with Marker Griffon bindings. Great for groomers and light powder. Size 27.5 boots available too.",
        pricePerDay: 35,
        category: "winter",
        condition: "good",
        location: "Park City, UT",
        ownerId: emma.id,
        images: {
          create: [
            { url: "/images/gear/skis-1.jpg", order: 0 },
            { url: "/images/gear/skis-2.jpg", order: 1 },
          ],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "MSR Lightning Ascent Snowshoes",
        description:
          "High-performance snowshoes for backcountry terrain. 25-inch size, great traction on steep slopes. Includes trekking poles.",
        pricePerDay: 15,
        category: "winter",
        condition: "like-new",
        location: "Park City, UT",
        ownerId: emma.id,
        images: {
          create: [{ url: "/images/gear/snowshoes-1.jpg", order: 0 }],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Black Diamond Avalanche Safety Kit",
        description:
          "Complete avy safety kit: beacon, probe, and shovel. Essential for backcountry skiing/riding. Beacon batteries fresh.",
        pricePerDay: 20,
        category: "winter",
        condition: "like-new",
        location: "Park City, UT",
        ownerId: emma.id,
        images: {
          create: [{ url: "/images/gear/avy-kit-1.jpg", order: 0 }],
        },
      },
    }),

    // Hiking
    prisma.listing.create({
      data: {
        title: "Osprey Atmos AG 65 Backpack",
        description:
          "Anti-gravity suspension backpacking pack, size L. Incredibly comfortable even with heavy loads. Multiple compartments and easy access.",
        pricePerDay: 12,
        category: "hiking",
        condition: "good",
        location: "Portland, OR",
        ownerId: jake.id,
        images: {
          create: [{ url: "/images/gear/backpack-1.jpg", order: 0 }],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Garmin inReach Mini 2 Satellite Communicator",
        description:
          "Stay connected in the backcountry. Two-way messaging, SOS, GPS tracking. Active subscription included for rental period.",
        pricePerDay: 10,
        category: "hiking",
        condition: "like-new",
        location: "Denver, CO",
        ownerId: alex.id,
        images: {
          create: [{ url: "/images/gear/inreach-1.jpg", order: 0 }],
        },
      },
    }),
    prisma.listing.create({
      data: {
        title: "Trekking Poles (Pair) - Black Diamond Distance Carbon",
        description:
          "Ultralight carbon fiber trekking poles. Foldable, compact design. Z-fold mechanism deploys in seconds.",
        pricePerDay: 6,
        category: "hiking",
        condition: "like-new",
        location: "Boulder, CO",
        ownerId: sarah.id,
        images: {
          create: [{ url: "/images/gear/poles-1.jpg", order: 0 }],
        },
      },
    }),
  ]);

  // Create some completed rentals with reviews
  const rental1 = await prisma.rental.create({
    data: {
      startDate: new Date("2025-06-15"),
      endDate: new Date("2025-06-18"),
      totalPrice: 45,
      status: "completed",
      renterId: jake.id,
      ownerId: sarah.id,
      listingId: listings[0].id, // tent
    },
  });

  await prisma.review.create({
    data: {
      rating: 5,
      comment:
        "Amazing tent! Super easy to set up and very spacious. Sarah was great to coordinate with. Would definitely rent again.",
      reviewerId: jake.id,
      revieweeId: sarah.id,
      listingId: listings[0].id,
      rentalId: rental1.id,
    },
  });

  const rental2 = await prisma.rental.create({
    data: {
      startDate: new Date("2025-07-01"),
      endDate: new Date("2025-07-03"),
      totalPrice: 50,
      status: "completed",
      renterId: sarah.id,
      ownerId: maria.id,
      listingId: listings[7].id, // SUP
    },
  });

  await prisma.review.create({
    data: {
      rating: 4,
      comment:
        "Great paddleboard, very stable. Pump took a while but worth it. Maria was super responsive.",
      reviewerId: sarah.id,
      revieweeId: maria.id,
      listingId: listings[7].id,
      rentalId: rental2.id,
    },
  });

  const rental3 = await prisma.rental.create({
    data: {
      startDate: new Date("2025-12-20"),
      endDate: new Date("2025-12-23"),
      totalPrice: 105,
      status: "completed",
      renterId: alex.id,
      ownerId: emma.id,
      listingId: listings[9].id, // skis
    },
  });

  await prisma.review.create({
    data: {
      rating: 5,
      comment:
        "Perfect ski setup! Skis were freshly waxed and edges were sharp. Emma even helped me adjust the bindings. 10/10.",
      reviewerId: alex.id,
      revieweeId: emma.id,
      listingId: listings[9].id,
      rentalId: rental3.id,
    },
  });

  // Create a pending rental
  await prisma.rental.create({
    data: {
      startDate: new Date("2026-03-01"),
      endDate: new Date("2026-03-05"),
      totalPrice: 180,
      status: "pending",
      note: "Planning a trip to Moab! Would love to take the Tallboy on some trails.",
      renterId: jake.id,
      ownerId: alex.id,
      listingId: listings[5].id, // mountain bike
    },
  });

  // Create a conversation
  const conversation = await prisma.conversation.create({
    data: {
      listingId: listings[5].id,
      participants: {
        create: [{ userId: jake.id }, { userId: alex.id }],
      },
      messages: {
        create: [
          {
            content:
              "Hey! I'm interested in renting your mountain bike for a Moab trip. What size rider is it best for?",
            senderId: jake.id,
          },
          {
            content:
              "Hey Jake! It fits riders 5'10\" to 6'2\" pretty well. Are you in that range?",
            senderId: alex.id,
          },
          {
            content:
              "Perfect, I'm 6'0\". I'll put in a rental request. Thanks!",
            senderId: jake.id,
          },
        ],
      },
    },
  });

  console.log("Seed data created successfully!");
  console.log(`Created ${users.length} users`);
  console.log(`Created ${listings.length} listings`);
  console.log("Created 4 rentals (3 completed with reviews, 1 pending)");
  console.log("Created 1 conversation with 3 messages");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

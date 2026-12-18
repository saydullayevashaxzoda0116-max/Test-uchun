const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    await prisma.listing.createMany({
        data: [
            { title: "Yunusobodda 3 xonali kvartira", city: "Toshkent", type: "kvartira", price: 65000, rooms: 3 },
            { title: "Chilonzorda 2 xonali kvartira", city: "Toshkent", type: "kvartira", price: 48000, rooms: 2 },
            { title: "Hovli uy", city: "Samarqand", type: "hovli", price: 90000, rooms: 5 },
            { title: "Markazda 1 xonali kvartira", city: "Samarqand", type: "kvartira", price: 30000, rooms: 1 },
            { title: "Zamonaviy uy", city: "Buxoro", type: "hovli", price: 75000, rooms: 4 },
        ],
    });
}

main().then(() => prisma.$disconnect());
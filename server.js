const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

// public papkadagi fayllarni brauzerga beradi
app.use(express.static(__dirname));

app.get('/api/listings', async (req, res) => {
    const { search, type, rooms, minPrice, maxPrice } = req.query;

    // Bo'sh shart, faqat tanlangan filtrlarni qo'shamiz
    const where = {};

    if (type) where.type = type;

    if (rooms) {
        where.rooms = rooms === '5' ? { gte: 5 } : Number(rooms);
    }
     
    if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice) where.price.gte = Number(minPrice);
        if (maxPrice) where.price.lte = Number(maxPrice);
    }

    if (search) {
        where.OR = [
            { title: { contains: search } },
            { city: { contains: search } },
        ];
    }

    const listings = await prisma.listing.findMany({ where });
    res.json(listings);
});
//elon qo'shish
app.post('/api/listings', async (req, res) => {
    const { title, city, type, price, rooms, phone } = req.body;

    const listing = await prisma.listing.create({
        data: {
            title: title,
            city: city,
            type: type,
            price: Number(price),
            rooms: Number(rooms),
            phone: phone,
        },
    });

    res.json(listing);
});

// E'lonni o'chirish
app.delete('/api/listings/:id', async (req, res) => {
    await prisma.listing.delete({
        where: { id: Number(req.params.id) },
    });
    res.json({ ok: true });
});

// E'lonni tahrirlash
app.put('/api/listings/:id', async (req, res) => {
    const { title, city, type, price, rooms } = req.body;

    const listing = await prisma.listing.update({
        where: { id: Number(req.params.id) },
        data: {
            title: title,
            city: city,
            type: type,
            price: Number(price),
            rooms: Number(rooms),
        },
    });
    res.json(listing);
});

app.listen(3000, () => console.log('http://localhost:3000'));   
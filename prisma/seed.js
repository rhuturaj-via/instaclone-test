import { PrismaClient } from '@prisma/client';
import { subHours, subMinutes } from 'date-fns';

const prisma = new PrismaClient();

const users = [
  {
    username: 'lina.studio',
    fullName: 'Lina Ortega',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    bio: 'Creative director chasing neon nights and quiet mornings.',
    verified: true,
  },
  {
    username: 'marco.moves',
    fullName: 'Marco Ellis',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    bio: 'Street photographer. Coffee first, shutter second.',
    verified: false,
  },
  {
    username: 'sora.travels',
    fullName: 'Sora Bennett',
    avatarUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    bio: 'Collecting skylines, playlists, and tiny food spots.',
    verified: true,
  },
  {
    username: 'noah.fit',
    fullName: 'Noah Carter',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    bio: 'Training hard. Sharing routines that actually stick.',
    verified: false,
  },
  {
    username: 'maya.eats',
    fullName: 'Maya Chen',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    bio: 'Late-night recipes and city brunch maps.',
    verified: false,
  },
];

const stories = [
  {
    username: 'lina.studio',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    caption: 'Wardrobe test before tonight’s rooftop set.',
  },
  {
    username: 'marco.moves',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    caption: 'Golden hour hit different downtown.',
  },
  {
    username: 'sora.travels',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    caption: 'Ocean air and zero notifications.',
  },
  {
    username: 'maya.eats',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    caption: 'Testing a cardamom cold brew recipe.',
  },
];

const posts = [
  {
    username: 'lina.studio',
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
    caption: 'Built a whole mood board around chrome textures, soft flash, and plum tones. Tonight’s campaign shoot is going to be unreal.',
    location: 'SoHo, New York',
    likes: 1842,
    comments: 126,
    likedByUser: true,
    savedByUser: false,
    createdAt: subMinutes(new Date(), 42),
  },
  {
    username: 'marco.moves',
    imageUrl: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    caption: 'Rain on the pavement, reflections everywhere, and one perfect frame after twenty misses.',
    location: 'Chicago Riverwalk',
    likes: 932,
    comments: 48,
    likedByUser: false,
    savedByUser: true,
    createdAt: subHours(new Date(), 3),
  },
  {
    username: 'sora.travels',
    imageUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    caption: 'A sunrise swim, a tiny beach café, and a promise to stay offline for at least one afternoon.',
    location: 'Byron Bay',
    likes: 2640,
    comments: 201,
    likedByUser: true,
    savedByUser: true,
    createdAt: subHours(new Date(), 7),
  },
  {
    username: 'noah.fit',
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    caption: 'Today’s circuit: sled pushes, kettlebell swings, and a brutal finisher. Saved the full routine in highlights.',
    location: 'Brooklyn Strength Lab',
    likes: 1187,
    comments: 73,
    likedByUser: false,
    savedByUser: false,
    createdAt: subHours(new Date(), 11),
  },
  {
    username: 'maya.eats',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    caption: 'Found a candlelit pasta bar with handmade ricotta pillows and the kind of playlist you want to steal.',
    location: 'North End, Boston',
    likes: 1544,
    comments: 89,
    likedByUser: true,
    savedByUser: false,
    createdAt: subHours(new Date(), 18),
  },
];

async function main() {
  await prisma.story.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  const createdUsers = {};

  for (const user of users) {
    createdUsers[user.username] = await prisma.user.create({ data: user });
  }

  for (const story of stories) {
    await prisma.story.create({
      data: {
        userId: createdUsers[story.username].id,
        imageUrl: story.imageUrl,
        caption: story.caption,
      },
    });
  }

  for (const post of posts) {
    await prisma.post.create({
      data: {
        userId: createdUsers[post.username].id,
        imageUrl: post.imageUrl,
        caption: post.caption,
        location: post.location,
        likes: post.likes,
        comments: post.comments,
        likedByUser: post.likedByUser,
        savedByUser: post.savedByUser,
        createdAt: post.createdAt,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

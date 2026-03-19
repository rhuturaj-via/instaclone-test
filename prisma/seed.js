import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const users = [
  {
    username: 'lina.studio',
    fullName: 'Lina Mercer',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    bio: 'Creative director chasing color, coffee, and city light.',
    verified: true,
    followers: 12840,
    following: 412,
    postsCount: 148,
  },
  {
    username: 'miles.nomad',
    fullName: 'Miles Ortega',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    bio: 'Travel filmmaker. Weekend hikes, weekday edits.',
    verified: false,
    followers: 8421,
    following: 289,
    postsCount: 96,
  },
  {
    username: 'noor.eats',
    fullName: 'Noor Rahman',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    bio: 'Documenting beautiful plates and neighborhood gems.',
    verified: true,
    followers: 22110,
    following: 530,
    postsCount: 203,
  },
  {
    username: 'kai.moves',
    fullName: 'Kai Bennett',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    bio: 'Movement coach. Sunrise runs and mindful routines.',
    verified: false,
    followers: 6740,
    following: 188,
    postsCount: 74,
  }
];

const posts = [
  {
    username: 'lina.studio',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Golden hour on Mercer Street. Saving this palette for the next campaign ✨',
    location: 'SoHo, New York',
    likes: 2481,
    comments: [
      { username: 'miles.nomad', text: 'That light is unreal.' },
      { username: 'noor.eats', text: 'Magazine cover energy.' }
    ]
  },
  {
    username: 'miles.nomad',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    caption: 'Caught the first ferry out and found this quiet stretch before the city woke up.',
    location: 'Lisbon, Portugal',
    likes: 1934,
    comments: [
      { username: 'kai.moves', text: 'Need this reset.' },
      { username: 'lina.studio', text: 'The framing is perfect.' }
    ]
  },
  {
    username: 'noor.eats',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    caption: 'Tonight’s special: charred citrus, handmade pasta, and the kind of table you stay at for hours.',
    location: 'Brooklyn, New York',
    likes: 3210,
    comments: [
      { username: 'lina.studio', text: 'I can smell this photo.' },
      { username: 'miles.nomad', text: 'Adding to my list immediately.' }
    ]
  }
];

const stories = [
  ['lina.studio', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'],
  ['miles.nomad', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'],
  ['noor.eats', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80'],
  ['kai.moves', 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=400&q=80']
];

async function main() {
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.story.deleteMany();
  await prisma.user.deleteMany();

  const createdUsers = {};

  for (const user of users) {
    createdUsers[user.username] = await prisma.user.create({ data: user });
  }

  for (const [username, imageUrl] of stories) {
    await prisma.story.create({
      data: {
        userId: createdUsers[username].id,
        imageUrl,
      },
    });
  }

  for (const post of posts) {
    const createdPost = await prisma.post.create({
      data: {
        userId: createdUsers[post.username].id,
        imageUrl: post.imageUrl,
        caption: post.caption,
        location: post.location,
        likes: post.likes,
        commentsCount: post.comments.length,
      },
    });

    await prisma.comment.createMany({
      data: post.comments.map((comment) => ({
        postId: createdPost.id,
        username: comment.username,
        text: comment.text,
      })),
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

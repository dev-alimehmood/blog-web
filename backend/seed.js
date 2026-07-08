require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');
const Backlink = require('./models/Backlink');
const InlineLink = require('./models/InlineLink');

// Temporary mock data mapping
const statuses = ['Published', 'Draft', 'In Review'];
const types = ['Dofollow', 'Nofollow', 'Sponsored'];

const mockUsersData = [
  { name: 'Ali Mehmood', email: 'dev.alimehmood@gmail.com', role: 'Super Admin', password: 'password123', avatarUrl: 'https://i.pravatar.cc/150?u=jane' },
  { name: 'Muhammad Moeez', email: 'info.moeezraj@gmail.com', role: 'Admin', password: 'password123', avatarUrl: 'https://i.pravatar.cc/150?u=john' },
  { name: 'Alice Johnson', email: 'alice@blogcms.com', role: 'User', password: 'password123', avatarUrl: 'https://i.pravatar.cc/150?u=alice' },
  { name: 'Bob Wilson', email: 'bob@blogcms.com', role: 'User', password: 'password123', avatarUrl: 'https://i.pravatar.cc/150?u=bob' },
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected!');

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Post.deleteMany({});
    await Backlink.deleteMany({});
    await InlineLink.deleteMany({});

    console.log('Inserting Users...');
    const createdUsers = await User.insertMany(mockUsersData);

    console.log('Generating 20 Posts...');
    const postsData = Array.from({ length: 20 }, (_, i) => {
      const status = statuses[i % statuses.length];
      return {
        title: `Comprehensive Guide to ${['React', 'Next.js', 'SEO', 'Tailwind'][i % 4]} (Part ${i + 1})`,
        excerpt: 'This is a beautifully written excerpt that hooks the reader. Learn the best practices and latest techniques in modern web development.',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.',
        status: status,
        authorId: createdUsers[i % 4]._id,
        category: ['Development', 'SEO', 'Design', 'Marketing'][i % 4],
        views: status === 'Published' ? Math.floor(Math.random() * 5000) + 100 : 0,
        imageUrl: `https://picsum.photos/seed/${i + 100}/800/400`,
        seoKeywords: ['guide', 'tutorial', 'best practices', '2024']
      };
    });
    const createdPosts = await Post.insertMany(postsData);

    console.log('Generating Backlinks...');
    const backlinksData = Array.from({ length: 25 }, (_, i) => {
      const relatedPost = createdPosts[i % 20];
      return {
        targetUrl: `/blog/${relatedPost._id}`,
        targetTitle: relatedPost.title,
        sourceDomain: `techblog${i}.com`,
        sourceUrl: `https://techblog${i}.com/article-${i}`,
        status: ['Live', 'Planned', 'Lost', 'Contacted'][i % 4],
        type: types[i % types.length],
        assignedTo: createdUsers[i % 4]._id,
      };
    });
    await Backlink.insertMany(backlinksData);

    console.log('Generating Inline Links...');
    await InlineLink.insertMany([
      {
        postId: createdPosts[0]._id,
        anchorText: 'keyword research tools',
        targetUrl: 'https://clientsite.com/tools',
        linkCategory: 'client_backlink',
        relSponsored: true,
        openInNewTab: true,
        notes: 'Requested by Client A'
      },
      {
        postId: createdPosts[0]._id,
        anchorText: 'on-page optimization',
        targetUrl: `/blog/${createdPosts[1]._id}`,
        linkCategory: 'internal',
      }
    ]);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

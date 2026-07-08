// Mock Users
export const mockUsers = [
  { id: 1, name: 'Jane Doe', email: 'jane@example.com', role: 'Super Admin', status: 'Active' },
  { id: 2, name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 3, name: 'Alice Johnson', email: 'alice@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Bob Williams', email: 'bob@example.com', role: 'Admin', status: 'Active' },
];

// 20 Mock Posts with full data
export const mockPosts = Array.from({ length: 20 }, (_, i) => {
  const id = i + 1;
  const statuses = ['Published', 'Published', 'Published', 'Draft', 'In Review'];
  const status = statuses[i % statuses.length];
  
  return {
    id,
    title: `The Ultimate Guide to ${['Next.js', 'React', 'SEO', 'Tailwind', 'Node.js', 'PostgreSQL'][i % 6]} ${2024 - (i % 3)}`,
    excerpt: `Learn everything you need to know about modern web development in this comprehensive guide focusing on real-world examples and best practices.`,
    status,
    author: mockUsers[i % 4].name,
    date: new Date(2023, 10 - (i % 10), id).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    views: status === 'Published' ? Math.floor(Math.random() * 5000) + 100 : 0,
    category: ['Development', 'SEO', 'Design', 'Marketing'][i % 4],
    image: `https://picsum.photos/seed/${i + 100}/800/400`,
    seoKeywords: ['guide', 'tutorial', 'best practices', '2024'],
  };
});

// Mock Backlinks tied to posts
export const mockBacklinks = Array.from({ length: 25 }, (_, i) => {
  const statuses = ['Live', 'Planned', 'Lost', 'Contacted'];
  const types = ['Dofollow', 'Nofollow', 'Sponsored'];
  const relatedPost = mockPosts[i % 20];
  
  return {
    id: i + 1,
    targetUrl: `/blog/${relatedPost.id}`,
    targetTitle: relatedPost.title,
    sourceDomain: `techblog${i}.com`,
    sourceUrl: `https://techblog${i}.com/article-${i}`,
    status: statuses[i % statuses.length],
    type: types[i % types.length],
    assignedTo: mockUsers[i % 4].name,
  };
});

// Mock Inline Anchor Links
export const mockInlineLinks = [
  {
    id: 1,
    postId: 1,
    anchorText: 'keyword research tools',
    targetUrl: 'https://clientsite.com/tools',
    linkCategory: 'client_backlink',
    relNofollow: false,
    relSponsored: true,
    relUgc: false,
    openInNewTab: true,
    notes: 'Requested by Client A for Q3 campaign',
    createdAt: 'Oct 15, 2023',
  },
  {
    id: 2,
    postId: 1,
    anchorText: 'on-page optimization',
    targetUrl: '/blog/3',
    linkCategory: 'internal',
    relNofollow: false,
    relSponsored: false,
    relUgc: false,
    openInNewTab: false,
    notes: '',
    createdAt: 'Oct 16, 2023',
  }
];

// Dynamic Stats calculation
export const getStats = () => ({
  totalPosts: mockPosts.length,
  published: mockPosts.filter(p => p.status === 'Published').length,
  drafts: mockPosts.filter(p => p.status === 'Draft').length,
  pendingReview: mockPosts.filter(p => p.status === 'In Review').length,
  liveBacklinks: mockBacklinks.filter(b => b.status === 'Live').length,
  lostBacklinks: mockBacklinks.filter(b => b.status === 'Lost').length,
  totalUsers: mockUsers.length
});

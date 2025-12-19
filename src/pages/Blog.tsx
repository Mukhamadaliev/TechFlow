import { FaCalendar, FaUser, FaArrowRight, FaTags } from 'react-icons/fa';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development in 2024',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development, from AI integration to serverless architecture.',
      author: 'Sarah Johnson',
      date: 'Dec 15, 2024',
      category: 'Web Development',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Building Scalable Cloud Applications',
      excerpt: 'Learn best practices for designing and deploying cloud-native applications that can scale with your business needs.',
      author: 'Michael Chen',
      date: 'Dec 10, 2024',
      category: 'Cloud Computing',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'UI/UX Design Principles That Matter',
      excerpt: 'Discover the fundamental design principles that create engaging and intuitive user experiences for modern applications.',
      author: 'Emily Davis',
      date: 'Dec 5, 2024',
      category: 'Design',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'Securing Your Web Applications',
      excerpt: 'Essential security practices every developer should implement to protect applications and user data from threats.',
      author: 'James Wilson',
      date: 'Nov 28, 2024',
      category: 'Security',
      readTime: '8 min read',
    },
    {
      id: 5,
      title: 'Mobile-First Development Strategy',
      excerpt: 'Why mobile-first approach is crucial for modern applications and how to implement it effectively in your projects.',
      author: 'Sarah Johnson',
      date: 'Nov 22, 2024',
      category: 'Mobile',
      readTime: '5 min read',
    },
    {
      id: 6,
      title: 'AI and Machine Learning Integration',
      excerpt: 'Practical ways to integrate AI and machine learning capabilities into your applications for enhanced functionality.',
      author: 'Michael Chen',
      date: 'Nov 15, 2024',
      category: 'AI & ML',
      readTime: '9 min read',
    },
  ];

  const categories = ['All', 'Web Development', 'Cloud Computing', 'Design', 'Security', 'Mobile', 'AI & ML'];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Blog</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Insights, updates, and best practices from our team of technology experts.
              Stay informed about the latest trends in software development and design.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    index === 0
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">{post.category[0]}</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FaCalendar size={14} />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="mb-3">
                    <span className="inline-block bg-blue-100 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FaUser size={14} />
                      <span>{post.author}</span>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 text-sm">
                      Read More
                      <FaArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Load More Posts
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-gray-600 mb-6">
                Get the latest articles, tutorials, and industry insights delivered
                straight to your inbox. Join our community of developers and tech
                enthusiasts.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Weekly newsletter with curated content
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Exclusive tips and best practices
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Early access to new resources
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  No spam, unsubscribe anytime
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <form className="space-y-4">
                <div>
                  <label htmlFor="newsletter-name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="newsletter-name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="newsletter-email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="newsletter-email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FaTags className="text-blue-600 text-4xl mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Popular Topics</h2>
            <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
              {['React', 'TypeScript', 'Node.js', 'Cloud', 'DevOps', 'AI', 'Design', 'Security', 'Mobile', 'API'].map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-blue-100 hover:text-blue-600 cursor-pointer transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

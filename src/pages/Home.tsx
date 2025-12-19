import { Link } from 'react-router-dom';
import { FaCode, FaMobile, FaCloud, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
  const features = [
    {
      icon: <FaCode size={40} />,
      title: 'Web Development',
      description: 'Building responsive and scalable web applications with modern technologies.',
    },
    {
      icon: <FaMobile size={40} />,
      title: 'Mobile Apps',
      description: 'Creating intuitive mobile experiences for iOS and Android platforms.',
    },
    {
      icon: <FaCloud size={40} />,
      title: 'Cloud Solutions',
      description: 'Deploying and managing applications on secure cloud infrastructure.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '200+', label: 'Happy Clients' },
    { number: '50+', label: 'Team Members' },
    { number: '15+', label: 'Years Experience' },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transform Your Business with Technology
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              We create innovative digital solutions that drive growth and success
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
              >
                Get Started
                <FaArrowRight className="ml-2" />
              </Link>
              <Link
                to="/services"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose TechFlow?
            </h2>
            <p className="text-xl text-gray-600">
              We deliver excellence in every project
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                We Build Solutions That Matter
              </h2>
              <p className="text-gray-600 mb-6">
                Our team of expert developers, designers, and strategists work together
                to deliver cutting-edge solutions that help your business thrive in the
                digital age.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  Agile development methodology
                </li>
                <li className="flex items-center text-gray-700">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  24/7 support and maintenance
                </li>
                <li className="flex items-center text-gray-700">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  Scalable and secure solutions
                </li>
                <li className="flex items-center text-gray-700">
                  <FaCheckCircle className="text-green-500 mr-3" />
                  On-time project delivery
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-12 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
              <p className="mb-6">
                Let's discuss how we can help bring your ideas to life with our
                innovative technology solutions.
              </p>
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
              >
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

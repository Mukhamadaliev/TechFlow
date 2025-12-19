import { FaCode, FaMobile, FaCloud, FaDatabase, FaPalette, FaChartLine, FaShieldAlt, FaCogs } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaCode size={50} />,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks like React, Vue, and Angular. We create responsive, fast, and scalable solutions.',
      features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions', 'API Integration'],
    },
    {
      icon: <FaMobile size={50} />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
      features: ['iOS Development', 'Android Development', 'React Native', 'Flutter Apps'],
    },
    {
      icon: <FaCloud size={50} />,
      title: 'Cloud Solutions',
      description: 'Enterprise-grade cloud infrastructure and migration services on AWS, Azure, and Google Cloud Platform.',
      features: ['Cloud Migration', 'DevOps Services', 'Serverless Architecture', 'Container Orchestration'],
    },
    {
      icon: <FaDatabase size={50} />,
      title: 'Database Management',
      description: 'Design, implementation, and optimization of database systems for optimal performance and reliability.',
      features: ['Database Design', 'Performance Tuning', 'Data Migration', 'Backup Solutions'],
    },
    {
      icon: <FaPalette size={50} />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that enhance user engagement and drive conversions.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
    },
    {
      icon: <FaChartLine size={50} />,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to grow your online presence and reach your target audience.',
      features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'Analytics & Reporting'],
    },
    {
      icon: <FaShieldAlt size={50} />,
      title: 'Cybersecurity',
      description: 'Protect your business with robust security solutions and best practices implementation.',
      features: ['Security Audits', 'Penetration Testing', 'Compliance Management', 'Security Training'],
    },
    {
      icon: <FaCogs size={50} />,
      title: 'Custom Solutions',
      description: 'Tailored technology solutions designed specifically for your unique business requirements.',
      features: ['Business Analysis', 'Custom Development', 'System Integration', 'Ongoing Support'],
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive technology solutions tailored to your business needs.
              We offer end-to-end services to help you succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600">
              Expert solutions across all aspects of modern technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our Process
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Discovery & Planning
                    </h3>
                    <p className="text-gray-600">
                      We start by understanding your business goals, challenges, and requirements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Design & Development
                    </h3>
                    <p className="text-gray-600">
                      Our team creates and implements solutions using best practices and modern technologies.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Testing & Quality Assurance
                    </h3>
                    <p className="text-gray-600">
                      Rigorous testing ensures your solution is reliable, secure, and performs optimally.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    4
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Launch & Support
                    </h3>
                    <p className="text-gray-600">
                      We deploy your solution and provide ongoing maintenance and support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Why Choose Our Services?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <FaChartLine className="mt-1 mr-3 flex-shrink-0" />
                  <span>Proven track record of successful project deliveries</span>
                </li>
                <li className="flex items-start">
                  <FaShieldAlt className="mt-1 mr-3 flex-shrink-0" />
                  <span>Enterprise-grade security and quality standards</span>
                </li>
                <li className="flex items-start">
                  <FaCogs className="mt-1 mr-3 flex-shrink-0" />
                  <span>Agile methodology for faster time-to-market</span>
                </li>
                <li className="flex items-start">
                  <FaCode className="mt-1 mr-3 flex-shrink-0" />
                  <span>Expertise in latest technologies and frameworks</span>
                </li>
                <li className="flex items-start">
                  <FaCloud className="mt-1 mr-3 flex-shrink-0" />
                  <span>24/7 support and maintenance services</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help transform your business and
            achieve your goals.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Request a Consultation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;

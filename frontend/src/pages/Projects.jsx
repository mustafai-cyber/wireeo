import useStore from '../store/useStore';

const Projects = () => {
  const projects = useStore((state) => state.projects);

  // Dummy projects data with enhanced design elements
  const dummyProjects = [
    {
      id: 'dummy-1',
      title: 'Smart Home Control System',
      description: 'Complete smart home automation system with voice control and energy monitoring for modern residential complexes.',
      icon: '🏠',
      features: ['Voice Control Integration', 'Energy Monitoring', 'Security Systems', 'Automated Climate Control'],
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'dummy-2',
      title: 'Industrial Automation Suite',
      description: 'Advanced industrial control systems with real-time monitoring and predictive maintenance capabilities.',
      icon: '🏭',
      features: ['Real-time Monitoring', 'Predictive Maintenance', 'Quality Control', 'Process Optimization'],
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'dummy-3',
      title: 'Commercial Building Wiring',
      description: 'Professional electrical wiring solutions for commercial buildings with smart grid integration.',
      icon: '🏢',
      features: ['Smart Grid Integration', 'Energy Efficiency', 'Safety Compliance', 'Scalable Design'],
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'dummy-4',
      title: 'IoT Sensor Network',
      description: 'Comprehensive IoT sensor network for smart monitoring and control across multiple applications.',
      icon: '📡',
      features: ['Sensor Integration', 'Data Analytics', 'Remote Monitoring', 'Automated Alerts'],
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'dummy-5',
      title: 'Energy Management System',
      description: 'Advanced energy management and optimization system for sustainable building operations.',
      icon: '⚡',
      features: ['Energy Optimization', 'Cost Reduction', 'Sustainability', 'Performance Analytics'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'dummy-6',
      title: 'Security Integration Platform',
      description: 'Integrated security platform with advanced threat detection and comprehensive protection.',
      icon: '🔒',
      features: ['Threat Detection', 'Access Control', 'Surveillance', 'Emergency Response'],
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ];

  // Combine user projects with dummy projects
  const allProjects = [...projects, ...dummyProjects];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')]"
        ></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Projects</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            Discover our successful project implementations that showcase innovation, quality, and transformative results.
          </p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-green-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-400 rounded-full opacity-20 animate-float animation-delay-1000"></div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, index) => (
              <div
                key={project.id}
                className={`bg-white rounded-2xl shadow-premium hover-lift overflow-hidden group animate-scale-in animation-delay-[${index * 0.1}s]`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || project.product?.baseImageUrl}
                    alt={project.title || project.product?.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4 text-4xl animate-bounce">{project.icon}</div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                    {project.title || project.product?.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                  {project.features && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">Key Features</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    View Case Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Let&apos;s discuss how we can bring your vision to life with our expertise and innovative solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
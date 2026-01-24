const Resources = () => {
  const resources = [
    {
      title: "Digital Transformation Guide",
      type: "Guide",
      description: "Comprehensive guide to planning and executing successful digital transformation initiatives.",
      downloadUrl: "#",
      icon: "📋",
      size: "2.4 MB",
      format: "PDF"
    },
    {
      title: "Cybersecurity Best Practices",
      type: "Whitepaper",
      description: "Essential security measures and strategies for protecting your digital assets.",
      downloadUrl: "#",
      icon: "🔒",
      size: "1.8 MB",
      format: "PDF"
    },
    {
      title: "Cloud Migration Checklist",
      type: "Checklist",
      description: "Step-by-step checklist to ensure smooth and successful cloud migration projects.",
      downloadUrl: "#",
      icon: "☁️",
      size: "856 KB",
      format: "PDF"
    },
    {
      title: "API Development Best Practices",
      type: "Guide",
      description: "Learn how to design, develop, and maintain robust APIs for modern applications.",
      downloadUrl: "#",
      icon: "🔌",
      size: "3.2 MB",
      format: "PDF"
    },
    {
      title: "Data Analytics Starter Kit",
      type: "Template",
      description: "Templates and frameworks for implementing data analytics in your organization.",
      downloadUrl: "#",
      icon: "📊",
      size: "4.1 MB",
      format: "ZIP"
    },
    {
      title: "DevOps Implementation Guide",
      type: "Guide",
      description: "Complete roadmap for implementing DevOps practices in your development workflow.",
      downloadUrl: "#",
      icon: "⚙️",
      size: "2.9 MB",
      format: "PDF"
    }
  ];

  const webinars = [
    {
      title: "Future of AI in Business",
      date: "March 15, 2024",
      duration: "60 min",
      description: "Explore how artificial intelligence is reshaping business operations and decision-making.",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Cloud Security Essentials",
      date: "March 22, 2024",
      duration: "45 min",
      description: "Learn the fundamentals of securing cloud infrastructure and applications.",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Digital Transformation Success Stories",
      date: "March 29, 2024",
      duration: "75 min",
      description: "Real-world case studies of successful digital transformation projects.",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2092&q=80')]"
        ></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Resources & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Downloads</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            Access our comprehensive library of guides, whitepapers, templates, and educational content to accelerate your digital journey.
          </p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-green-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-emerald-400 rounded-full opacity-20 animate-float animation-delay-1000"></div>
      </section>

      {/* Downloads Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">Free Downloads</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Download our expert-curated resources to gain insights and accelerate your projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-premium hover-lift p-6 animate-scale-in animation-delay-[${index * 0.1}s]`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{resource.icon}</div>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{resource.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{resource.format}</span>
                  <span>{resource.size}</span>
                </div>

                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinars Section */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">Upcoming Webinars</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Join our expert-led webinars to stay updated with the latest trends and best practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webinars.map((webinar, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-premium hover-lift overflow-hidden animate-scale-in animation-delay-[${index * 0.1}s]`}
              >
                <div className="relative">
                  <img
                    src={webinar.thumbnail}
                    alt={webinar.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Live
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {webinar.date}
                    <span className="mx-2">•</span>
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {webinar.duration}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{webinar.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{webinar.description}</p>

                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Subscribe to our newsletter for the latest insights, trends, and exclusive content delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto animate-fade-in-up animation-delay-400">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
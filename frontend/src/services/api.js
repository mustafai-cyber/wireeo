import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api", // Placeholder for backend
  timeout: 10000,
});

// Mock data for development - Updated according to specifications
const mockProductRanges = [
  {
    id: "activline",
    name: "ActivLine",
    description:
      "Professional access control solutions for high-security environments",
    products: [],
  },
  {
    id: "activtouch",
    name: "ActivTouch",
    description: "Touch-based access systems with modern interface design",
    products: [],
  },
  {
    id: "activentry",
    name: "ActivEntry",
    description:
      "Entry-level access control solutions for small to medium businesses",
    products: [],
  },
];

const mockProducts = [
  {
    id: 1,
    name: "ActivLine Pro X1",
    description:
      "High-security access control panel with biometric authentication",
    configuratorEnabled: true,
    range: "activline",
    category: "Access Control",
    keyBenefits: [
      "Multi-factor authentication",
      "Real-time monitoring",
      "Scalable architecture",
      "24/7 technical support",
    ],
    technicalHighlights: [
      "IP65 rated enclosure",
      "PoE+ support",
      "RESTful API integration",
      "Encrypted communication",
    ],
    images: ["/placeholder.jpg", "/placeholder2.jpg"],
    documents: [
      { name: "Technical Manual", url: "/manual.pdf", type: "manual" },
      { name: "Installation Guide", url: "/install.pdf", type: "guide" },
      { name: "Data Sheet", url: "/datasheet.pdf", type: "datasheet" },
    ],
    configuratorModel: "activline_pro",
    price: { base: 1299, currency: "EUR" },
  },
  {
    id: 2,
    name: "ActivTouch T200",
    description: "Touchscreen access terminal with modern glass design",
    configuratorEnabled: true,
    range: "activtouch",
    category: "Touch Terminals",
    keyBenefits: [
      "Intuitive touchscreen interface",
      "Customizable UI themes",
      "Contactless operation",
      "Energy efficient design",
    ],
    technicalHighlights: [
      '10.1" capacitive touchscreen',
      "Android-based OS",
      "WiFi & Ethernet connectivity",
      "SDK available",
    ],
    images: ["/placeholder.jpg"],
    documents: [
      { name: "User Manual", url: "/user-manual.pdf", type: "manual" },
      { name: "API Documentation", url: "/api-docs.pdf", type: "api" },
    ],
    configuratorModel: "activtouch_t200",
    price: { base: 899, currency: "EUR" },
  },
  {
    id: 3,
    name: "ActivEntry Basic",
    description: "Cost-effective access control for small businesses",
    configuratorEnabled: false,
    range: "activentry",
    category: "Entry Level",
    keyBenefits: [
      "Easy installation",
      "Basic access control",
      "Affordable pricing",
      "Simple management",
    ],
    technicalHighlights: [
      "4-inch display",
      "RFID card support",
      "Network connectivity",
      "Mobile app support",
    ],
    images: ["/placeholder.jpg"],
    documents: [
      { name: "Quick Start Guide", url: "/quickstart.pdf", type: "guide" },
    ],
    price: { base: 299, currency: "EUR" },
  },
];

const mockConfiguratorModels = {
  activline_pro: {
    layers: [
      {
        id: "base",
        name: "Product Base",
        type: "image",
        src: "/configurator/base.png",
        visible: true,
        editable: false,
        order: 1,
      },
      {
        id: "frame",
        name: "Frame",
        type: "variant",
        variants: [
          {
            id: "frame_steel",
            name: "Steel Frame",
            src: "/configurator/frame_steel.png",
            color: "#C0C0C0",
          },
          {
            id: "frame_aluminum",
            name: "Aluminum Frame",
            src: "/configurator/frame_aluminum.png",
            color: "#E8E8E8",
          },
          {
            id: "frame_black",
            name: "Black Frame",
            src: "/configurator/frame_black.png",
            color: "#000000",
          },
        ],
        visible: true,
        editable: true,
        order: 2,
      },
      {
        id: "background",
        name: "Background Panel",
        type: "color",
        colors: ["#FFFFFF", "#F8F9FA", "#E9ECEF", "#000000"],
        visible: true,
        editable: true,
        order: 3,
      },
      {
        id: "buttons",
        name: "Control Buttons",
        type: "variant",
        variants: [
          {
            id: "buttons_round",
            name: "Round Buttons",
            src: "/configurator/buttons_round.png",
          },
          {
            id: "buttons_square",
            name: "Square Buttons",
            src: "/configurator/buttons_square.png",
          },
        ],
        visible: true,
        editable: true,
        order: 4,
      },
      {
        id: "logo",
        name: "Custom Logo",
        type: "upload",
        visible: false,
        editable: true,
        order: 5,
      },
    ],
    textElements: [
      {
        id: "main_label",
        label: "Main Label",
        maxLength: 25,
        font: "Arial",
        color: "#000000",
        alignment: "center",
        defaultValue: "ACCESS CONTROL",
        visible: true,
        editable: true,
      },
      {
        id: "subtitle",
        label: "Subtitle",
        maxLength: 35,
        font: "Arial",
        color: "#666666",
        alignment: "center",
        defaultValue: "Touch to Enter",
        visible: true,
        editable: true,
      },
    ],
    compatibilityRules: [
      {
        type: "incompatible",
        items: ["frame_black", "background_white"],
        message: "Black frame is not compatible with white background",
      },
    ],
  },
  activtouch_t200: {
    layers: [
      {
        id: "base",
        name: "Touch Panel Base",
        type: "image",
        src: "/configurator/touch_base.png",
        visible: true,
        editable: false,
        order: 1,
      },
      {
        id: "bezel",
        name: "Bezel Design",
        type: "variant",
        variants: [
          {
            id: "bezel_silver",
            name: "Silver Bezel",
            src: "/configurator/bezel_silver.png",
          },
          {
            id: "bezel_black",
            name: "Black Bezel",
            src: "/configurator/bezel_black.png",
          },
          {
            id: "bezel_gold",
            name: "Gold Bezel",
            src: "/configurator/bezel_gold.png",
          },
        ],
        visible: true,
        editable: true,
        order: 2,
      },
    ],
    textElements: [
      {
        id: "welcome_text",
        label: "Welcome Text",
        maxLength: 50,
        font: "Roboto",
        color: "#333333",
        alignment: "center",
        defaultValue: "Welcome to Wireeo",
        visible: true,
        editable: true,
      },
    ],
    compatibilityRules: [],
  },
};

const mockAdminUsers = [
  {
    id: 1,
    username: "admin",
    password: "admin",
    role: "administrator",
    name: "System Admin",
  },
  {
    id: 2,
    username: "manager",
    password: "manager",
    role: "content-manager",
    name: "Content Manager",
  },
];

const mockUsers = [
  {
    id: 1,
    email: "user@example.com",
    password: "password",
    firstName: "John",
    lastName: "Doe",
  },
];

// API functions with comprehensive mock responses
export const apiService = {
  // Products
  getProducts: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts;
  },

  getProductById: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts.find((p) => p.id === parseInt(id));
  },

  getProductsByRange: async (rangeId) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts.filter((p) => p.range === rangeId);
  },

  getProductRanges: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProductRanges;
  },

  // Configurator
  getConfiguratorModel: async (modelId) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockConfiguratorModels[modelId] || null;
  },

  validateConfiguration: async (configuration) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Mock validation logic
    const errors = [];
    if (configuration.textElements) {
      Object.values(configuration.textElements).forEach((text) => {
        if (text.value && text.value.length > text.maxLength) {
          errors.push(`Text exceeds maximum length`);
        }
      });
    }
    return { isValid: errors.length === 0, errors };
  },

  saveConfiguration: async (configuration) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const configId = `config_${Date.now()}`;
    return {
      id: configId,
      ...configuration,
      savedAt: new Date().toISOString(),
      pdfUrl: `/api/configurations/${configId}/pdf`,
    };
  },

  exportConfigurationPDF: async (configId) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
      url: `/api/configurations/${configId}/pdf`,
      filename: `wireeo_config_${configId}.pdf`,
    };
  },

  // Admin
  login: async (credentials) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const user = mockAdminUsers.find(
      (u) =>
        u.username === credentials.username &&
        u.password === credentials.password,
    );
    if (user) {
      const { ...userWithoutPassword } = user;
      return {
        token: `mock-token-${user.id}`,
        user: userWithoutPassword,
      };
    }
    throw new Error("Invalid credentials");
  },

  // User authentication
  userLogin: async (credentials) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const user = mockUsers.find(
      (u) =>
        u.email === credentials.email && u.password === credentials.password,
    );
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return {
        token: `mock-token-${user.id}`,
        user: userWithoutPassword,
      };
    }
    throw new Error("Invalid email or password");
  },

  register: async (userData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const existingUser = mockUsers.find((u) => u.email === userData.email);
    if (existingUser) {
      throw new Error("User already exists");
    }
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    const { password, ...userWithoutPassword } = newUser;
    return {
      token: `mock-token-${newUser.id}`,
      user: userWithoutPassword,
    };
  },

  getAdminProducts: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts;
  },

  createProduct: async (productData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newProduct = {
      id: Date.now(),
      ...productData,
      createdAt: new Date().toISOString(),
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  updateProduct: async (id, data) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockProducts.findIndex((p) => p.id === parseInt(id));
    if (index !== -1) {
      mockProducts[index] = {
        ...mockProducts[index],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      return mockProducts[index];
    }
    throw new Error("Product not found");
  },

  deleteProduct: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockProducts.findIndex((p) => p.id === parseInt(id));
    if (index !== -1) {
      mockProducts.splice(index, 1);
      return { success: true };
    }
    throw new Error("Product not found");
  },

  toggleConfiguratorEnabled: async (productId) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const product = mockProducts.find((p) => p.id === parseInt(productId));
    if (product) {
      product.configuratorEnabled = !product.configuratorEnabled;
      return product;
    }
    throw new Error("Product not found");
  },

  // Content Management
  getContentPages: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      { id: "home", title: "Home Page", content: {} },
      { id: "about", title: "About Us", content: {} },
      { id: "contact", title: "Contact", content: {} },
    ];
  },

  updateContentPage: async (pageId, content) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { id: pageId, content, updatedAt: new Date().toISOString() };
  },

  // File Upload (mock)
  uploadFile: async (file, type) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      url: `/uploads/${type}/${Date.now()}_${file.name}`,
      filename: file.name,
      size: file.size,
      type: file.type,
    };
  },
};

export default api;

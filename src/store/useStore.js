import { create } from "zustand";

// Main store for the application
const useStore = create((set, get) => ({
  // Products state
  products: [],
  productRanges: [
    {
      id: "activline",
      name: "ActivLine",
      description: "Professional access control solutions",
    },
    {
      id: "activtouch",
      name: "ActivTouch",
      description: "Touch-based access systems",
    },
    {
      id: "activentry",
      name: "ActivEntry",
      description: "Entry-level access control",
    },
  ],
  categories: [],
  currentProduct: null,
  loading: false,
  error: null,

  // Configurator state
  configurator: {
    isOpen: false,
    product: null,
    elements: [], // Canvas elements: {id, type, x, y, width, height, rotation, text, fontSize, color, src, ...}
    selectedElementId: null,
    configuration: {
      id: null,
      productId: null,
      isValid: false,
      lastModified: null,
    },
    validationErrors: [],
  },

  // Admin state
  admin: {
    isLoggedIn: false,
    user: null,
    role: null, // 'administrator' or 'content-manager'
  },

  // UI state
  ui: {
    mobileMenuOpen: false,
    notifications: [],
  },

  // Actions
  setProducts: (products) => set({ products }),
  setProductRanges: (ranges) => set({ productRanges: ranges }),
  setCategories: (categories) => set({ categories }),
  setCurrentProduct: (product) => set({ currentProduct: product }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Configurator actions
  setProduct: (product) =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        product,
        configuration: {
          ...state.configurator.configuration,
          productId: product?.id,
          id: `config_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        },
      },
    })),
  addElement: (element) =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        elements: [
          ...state.configurator.elements,
          {
            ...element,
            id: `elem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          },
        ],
      },
    })),
  updateElement: (id, updates) =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        elements: state.configurator.elements.map((elem) =>
          elem.id === id ? { ...elem, ...updates } : elem,
        ),
      },
    })),
  deleteElement: (id) =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        elements: state.configurator.elements.filter((elem) => elem.id !== id),
        selectedElementId:
          state.configurator.selectedElementId === id
            ? null
            : state.configurator.selectedElementId,
      },
    })),
  selectElement: (id) =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        selectedElementId: id,
      },
    })),
  clearSelection: () =>
    set((state) => ({
      configurator: {
        ...state.configurator,
        selectedElementId: null,
      },
    })),
  validateConfiguration: () => {
    const state = get();
    const { configuration, compatibilityRules, layers, textElements } =
      state.configurator;

    const errors = [];

    // Validate layer compatibility
    compatibilityRules.forEach((rule) => {
      if (!rule.validate(configuration.layers)) {
        errors.push(rule.message);
      }
    });

    // Validate text constraints
    textElements.forEach((text) => {
      if (text.value && text.value.length > text.maxLength) {
        errors.push(
          `Text "${text.label}" exceeds maximum length of ${text.maxLength} characters`,
        );
      }
    });

    const isValid = errors.length === 0;

    set((state) => ({
      configurator: {
        ...state.configurator,
        configuration: {
          ...state.configurator.configuration,
          isValid,
        },
        validationErrors: errors,
      },
    }));

    return isValid;
  },
  exportConfiguration: () => {
    const state = get();
    const { configuration } = state.configurator;

    // Generate PDF or export data
    return {
      ...configuration,
      exportDate: new Date().toISOString(),
      pdfUrl: `/api/configurations/${configuration.id}/pdf`,
    };
  },

  // Admin actions
  loginAdmin: (user, role = "content-manager") =>
    set({ admin: { isLoggedIn: true, user, role } }),
  logoutAdmin: () =>
    set({ admin: { isLoggedIn: false, user: null, role: null } }),

  // UI actions
  toggleMobileMenu: () =>
    set((state) => ({
      ui: { ...state.ui, mobileMenuOpen: !state.ui.mobileMenuOpen },
    })),
  closeMobileMenu: () =>
    set((state) => ({
      ui: { ...state.ui, mobileMenuOpen: false },
    })),
  addNotification: (notification) =>
    set((state) => ({
      ui: {
        ...state.ui,
        notifications: [
          ...state.ui.notifications,
          { ...notification, id: Date.now() },
        ],
      },
    })),
  removeNotification: (id) =>
    set((state) => ({
      ui: {
        ...state.ui,
        notifications: state.ui.notifications.filter((n) => n.id !== id),
      },
    })),

  // Product management actions (for admin)
  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),
  updateProduct: (id, updates) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p,
      ),
    })),
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),
  toggleConfiguratorEnabled: (productId) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === productId
          ? { ...p, configuratorEnabled: !p.configuratorEnabled }
          : p,
      ),
    })),
}));

export default useStore;

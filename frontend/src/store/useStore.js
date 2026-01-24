import { create } from "zustand";

// Main store for the application
const COLLECTION_KEY = "collection";

const getInitialCollection = () => {
  try {
    const stored = localStorage.getItem(COLLECTION_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure all products have _instanceId
      return parsed.map((product) => ({
        ...product,
        _instanceId: product._instanceId || Date.now() + Math.random(),
      }));
    }
    return [];
  } catch {
    return [];
  }
};

const useStore = create((set, get) => ({
  // Products state
  products: [],
  collection: getInitialCollection(),
  pendingCollection: [],
  pendingDuplicates: [],
  pendingProjects: [],
  pendingPdfCollection: [],
  pdfConfigurations: [],
  // Toast state
  toast: { open: false, message: "", actionLabel: null, onAction: null },
  // Collection actions
  addToPending: (product) => {
    set((state) => {
      try {
        console.debug("addToPending called for", product && product.id);
      } catch (e) {
        // Ignore debug errors
      }
      const productWithInstance = {
        ...product,
        _instanceId: Date.now() + Math.random(),
      };
      const updatedPending = [...state.pendingCollection, productWithInstance];
      try {
        console.debug(
          "pending collection updated length",
          updatedPending.length,
        );
      } catch (e) {
        // Ignore debug errors
      }
      set({
        pendingCollection: updatedPending,
        toast: {
          open: true,
          message:
            updatedPending.length === 1
              ? "1 product is added"
              : `${updatedPending.length} products are added`,
          actionLabel: "Save",
          onAction: () => get().savePending(),
        },
      });
      return { pendingCollection: updatedPending };
    });
  },
  savePendingAsPdf: () => {
    const state = get();
    const products = state.pendingPdfCollection;
    try {
      console.debug(
        "savePendingAsPdf called, products:",
        products && products.length,
      );
    } catch (e) {
      // Ignore debug errors
    }

    // Create PDF configuration entry
    const pdfConfig = {
      id: `pdf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      description:
        products.length === 1
          ? `${products[0].name} Configuration`
          : `${products.length} Products Configuration`,
      date: new Date().toLocaleDateString("en-GB"), // DD.MM.YYYY format
      amount: products.length.toString(),
      actions: "Configuration PDF",
      products: products,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      pdfConfigurations: [...state.pdfConfigurations, pdfConfig],
      toast: {
        open: true,
        message: `PDF configuration saved successfully! ${products.length} product${products.length !== 1 ? "s" : ""} configured.`,
        actionLabel: null,
        onAction: null,
      },
    }));

    try {
      window.dispatchEvent(
        new CustomEvent("generatePdf", { detail: { products } }),
      );
      try {
        console.debug("generatePdf event dispatched");
      } catch (e) {
        // Ignore debug errors
      }
    } catch (e) {
      // ignore
    }
    // Clear the pending PDF collection after dispatching
    get().clearPendingPdfCollection();
  },
  savePending: () => {
    set((state) => {
      const updatedCollection = [
        ...state.collection,
        ...state.pendingCollection,
      ];
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(updatedCollection));
      set({
        collection: updatedCollection,
        pendingCollection: [],
        toast: {
          open: true,
          message: "All products added to collection successfully",
          actionLabel: "Go to Collections",
          onAction: () => {
            // Navigation will be handled in component
            window.dispatchEvent(new CustomEvent("navigateToCollection"));
          },
        },
      });
      return { collection: updatedCollection, pendingCollection: [] };
    });
  },
  addToCollection: (product) => {
    const state = get();
    const productWithInstance = {
      ...product,
      _instanceId: product._instanceId || Date.now() + Math.random(),
    };
    const updated = [...state.collection, productWithInstance];
    set({ collection: updated });
    localStorage.setItem(COLLECTION_KEY, JSON.stringify(updated));
    return true;
  },
  removeFromCollection: (instanceId) => {
    try {
      console.log("Removing from collection, instanceId:", instanceId);
      console.log("Current collection:", get().collection);
      const updated = get().collection.filter(
        (p) => p._instanceId !== instanceId && p.id !== instanceId,
      );
      console.log("Updated collection:", updated);
      set({ collection: updated });
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Error removing from collection:", error);
    }
  },
  clearCollection: () => {
    set({ collection: [] });
    localStorage.removeItem(COLLECTION_KEY);
  },
  clearPendingCollection: () => {
    set({ pendingCollection: [] });
  },
  addToPendingDuplicates: (product) => {
    set((state) => {
      const duplicatedProduct = {
        ...product,
        _instanceId: Date.now() + Math.random(),
        id: Date.now() + Math.random(),
        name: `${product.name} (Copy)`,
      };
      const updatedDuplicates = [...state.pendingDuplicates, duplicatedProduct];
      set({
        pendingDuplicates: updatedDuplicates,
        toast: {
          open: true,
          message:
            updatedDuplicates.length === 1
              ? "1 product added"
              : `${updatedDuplicates.length} products added`,
          actionLabel: "Save",
          onAction: () => get().savePendingDuplicates(),
        },
      });
      return { pendingDuplicates: updatedDuplicates };
    });
  },
  savePendingDuplicates: () => {
    set((state) => {
      const updatedCollection = [
        ...state.collection,
        ...state.pendingDuplicates,
      ];
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(updatedCollection));
      set({
        collection: updatedCollection,
        pendingDuplicates: [],
        toast: {
          open: true,
          message: "All duplicates added to collection successfully",
          actionLabel: null,
          onAction: null,
        },
      });
      return { collection: updatedCollection, pendingDuplicates: [] };
    });
  },
  clearPendingDuplicates: () => {
    set({ pendingDuplicates: [] });
  },
  // Project actions
  addToPendingProjects: (product) => {
    set((state) => {
      const exists = state.pendingProjects.some((p) => p.id === product.id);
      if (exists) {
        set({
          toast: {
            open: true,
            message: "Product already in pending projects",
            actionLabel: null,
            onAction: null,
          },
        });
        return state;
      }
      const updatedPending = [...state.pendingProjects, product];
      set({
        pendingProjects: updatedPending,
        toast: {
          open: true,
          message: `${updatedPending.length} product${updatedPending.length !== 1 ? "s" : ""} added`,
          actionLabel: "Save",
          onAction: () => get().savePendingProjects(),
        },
      });
      return { pendingProjects: updatedPending };
    });
  },
  savePendingProjects: () => {
    set((state) => {
      // Create a new project with the pending products
      const newProject = {
        id: `project_${Date.now()}`,
        name: `Project ${state.projects.length + 1}`,
        products: [...state.pendingProjects],
        createdAt: new Date().toISOString(),
      };
      const updatedProjects = [...state.projects, newProject];
      set({
        projects: updatedProjects,
        pendingProjects: [],
        toast: {
          open: true,
          message: "All products are added successfully",
          actionLabel: "Go to Projects",
          onAction: () => {
            // Navigation will be handled in component
            window.dispatchEvent(new CustomEvent("navigateToProjectsTab"));
          },
        },
      });
      return { projects: updatedProjects, pendingProjects: [] };
    });
  },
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

  // User state
  user: {
    isLoggedIn: false,
    user: null,
  },

  // UI state
  ui: {
    mobileMenuOpen: false,
    notifications: [],
    showPdfButton: false,
    selectedProductForPdf: null,
  },

  // Toast actions
  closeToast: () =>
    set({
      toast: { open: false, message: "", actionLabel: null, onAction: null },
    }),

  // Projects state
  projects: [],
  editedProductIds: new Set(),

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
    const { configuration, compatibilityRules, textElements } =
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

  // User actions
  loginUser: (user) => set({ user: { isLoggedIn: true, user } }),
  logoutUser: () => set({ user: { isLoggedIn: false, user: null } }),
  registerUser: (user) => set({ user: { isLoggedIn: true, user } }),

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
  // UI helpers for PDF button visibility
  showPdfButton: (product) =>
    set((state) => {
      const exists = state.pendingPdfCollection.some(
        (p) => p.id === product.id,
      );
      if (exists) {
        // Could show a toast here if needed
        return state;
      }
      const updatedPending = [...state.pendingPdfCollection, product];
      return {
        pendingPdfCollection: updatedPending,
      };
    }),
  hidePdfButton: () =>
    set((state) => ({
      ui: { ...state.ui, showPdfButton: false, selectedProductForPdf: null },
    })),
  clearPendingPdfCollection: () =>
    set(() => ({
      pendingPdfCollection: [],
    })),

  // Projects actions
  addToProjects: (product, quantity = 1) =>
    set((state) => {
      const existingProject = state.projects.find(
        (p) => p.productId === product.id,
      );
      if (existingProject) {
        return {
          projects: state.projects.map((p) =>
            p.productId === product.id
              ? { ...p, quantity: p.quantity + quantity }
              : p,
          ),
        };
      } else {
        return {
          projects: [
            ...state.projects,
            {
              id: `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              productId: product.id,
              product,
              quantity,
              addedDate: new Date().toISOString(),
            },
          ],
        };
      }
    }),
  // Create a separate project instance even if same product already exists
  addProjectInstance: (product, quantity = 1, name = null) =>
    set((state) => ({
      projects: [
        ...state.projects,
        {
          id: `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          productId: product.id,
          product,
          quantity,
          name,
          addedDate: new Date().toISOString(),
        },
      ],
    })),
  removeFromProjects: (projectId) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== projectId),
    })),
  updateProjectQuantity: (projectId, quantity) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId ? { ...p, quantity } : p,
      ),
    })),
  markProductAsEdited: (productId) =>
    set((state) => ({
      editedProductIds: new Set([...state.editedProductIds, productId]),
    })),
}));

export default useStore;

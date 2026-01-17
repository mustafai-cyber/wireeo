// src/data/products.js
export const productRanges = [
  {
    id: "switches",
    name: "Switches",
    description: "Electrical switches for various applications",
    imageUrl: "https://via.placeholder.com/300x200?text=Switches",
  },
  {
    id: "sockets",
    name: "Sockets",
    description: "Power outlets and sockets",
    imageUrl: "https://via.placeholder.com/300x200?text=Sockets",
  },
  {
    id: "panels",
    name: "Control Panels",
    description: "Electrical control panels and enclosures",
    imageUrl: "https://via.placeholder.com/300x200?text=Panels",
  },
];

export const products = [
  // Switches
  {
    id: "sw1",
    name: "Single Pole Light Switch",
    rangeId: "switches",
    description: "Standard single pole light switch for residential use",
    baseImageUrl: "/test.png",
  },
  {
    id: "sw2",
    name: "Double Pole Switch",
    rangeId: "switches",
    description: "Double pole switch for higher voltage applications",
    baseImageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    id: "sw3",
    name: "Dimmer Switch",
    rangeId: "switches",
    description: "Dimmable switch for LED lighting control",
    baseImageUrl:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  // Sockets
  {
    id: "sk1",
    name: "Standard Power Socket",
    rangeId: "sockets",
    description: "Standard 120V power outlet",
    baseImageUrl:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    id: "sk2",
    name: "USB Power Socket",
    rangeId: "sockets",
    description: "Power socket with built-in USB ports",
    baseImageUrl:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    id: "sk3",
    name: "Weatherproof Socket",
    rangeId: "sockets",
    description: "Outdoor weatherproof power outlet",
    baseImageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  // Panels
  {
    id: "pn1",
    name: "Main Distribution Panel",
    rangeId: "panels",
    description: "Main electrical distribution panel for buildings",
    baseImageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    id: "pn2",
    name: "Control Panel",
    rangeId: "panels",
    description: "Custom control panel for automation systems",
    baseImageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    id: "pn3",
    name: "Solar Panel Inverter Box",
    rangeId: "panels",
    description: "Enclosure for solar panel inverters",
    baseImageUrl:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80",
  },
];

export const getProductsByRange = (rangeId) => {
  return products.filter((product) => product.rangeId === rangeId);
};

export const getProductById = (id) => {
  return products.find((product) => product.id === id);
};

export const getRangeById = (id) => {
  return productRanges.find((range) => range.id === id);
};

"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface MenuItem {
  name: string;
  description: string;
  price: number | { [key: string]: number };
  tags: string[];
}

export interface SelectedItem {
  name: string;
  price: number;
  quantity: number;
  category: string;
  customization?: string;
}

interface AppContextType {
  theme: "day" | "night";
  toggleTheme: () => void;
  selectedItems: SelectedItem[];
  addItem: (item: MenuItem, category: string, priceKey?: string) => void;
  removeItem: (itemName: string) => void;
  updateQuantity: (itemName: string, quantity: number) => void;
  clearSelection: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isReserveOpen: boolean;
  setReserveOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<"day" | "night">("day");
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isReserveOpen, setReserveOpen] = useState(false);

  // Sync theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "night") {
      root.setAttribute("data-theme", "night");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "day" ? "night" : "day"));
  };

  const addItem = (item: MenuItem, category: string, priceKey?: string) => {
    // Resolve price
    let resolvedPrice = 0;
    let nameWithPriceKey = item.name;

    if (typeof item.price === "number") {
      resolvedPrice = item.price;
    } else if (item.price && typeof item.price === "object") {
      const key = priceKey || Object.keys(item.price)[0];
      resolvedPrice = item.price[key];
      // Format name to show selection key (e.g. "Margherita (12 inch)" or "Classic English Breakfast (Pork)")
      const formattedKey = key.replace("_", " ");
      nameWithPriceKey = `${item.name} (${formattedKey})`;
    }

    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.name === nameWithPriceKey);
      if (existing) {
        return prev.map((i) =>
          i.name === nameWithPriceKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { name: nameWithPriceKey, price: resolvedPrice, quantity: 1, category }];
    });
    
    // Automatically open the selection drawer when an item is added
    setCartOpen(true);
  };

  const removeItem = (itemName: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.name !== itemName));
  };

  const updateQuantity = (itemName: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemName);
      return;
    }
    setSelectedItems((prev) =>
      prev.map((i) => (i.name === itemName ? { ...i, quantity } : i))
    );
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        selectedItems,
        addItem,
        removeItem,
        updateQuantity,
        clearSelection,
        isCartOpen,
        setCartOpen,
        isReserveOpen,
        setReserveOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

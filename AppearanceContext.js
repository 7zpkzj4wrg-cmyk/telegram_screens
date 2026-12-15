import React, { createContext, useContext, useState } from 'react';

const DEFAULT_APPEARANCE = {
  theme: 'light', 
  accentColor: '#517DA2',
  textSize: 'medium', 
};

const AppearanceContext = createContext({
  appearance: DEFAULT_APPEARANCE,
  updateAppearance: () => {},
});

export function AppearanceProvider({ children }) {
  const [appearance, setAppearance] = useState(DEFAULT_APPEARANCE);

  const updateAppearance = (newValues) => {
    setAppearance((prev) => ({ ...prev, ...newValues }));
  };

  return (
    <AppearanceContext.Provider value={{ appearance, updateAppearance }}>
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  return useContext(AppearanceContext);
}
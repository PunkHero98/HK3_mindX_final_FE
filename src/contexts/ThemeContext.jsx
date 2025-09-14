import React, { createContext, useEffect, useState } from "react";

const ThemeContext = createContext(undefined);

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "theme",
}) {
  const [theme, setTheme] = useState(() => {
    // Kiểm tra localStorage trước
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem(storageKey);
      if (savedTheme && ["light", "dark"].includes(savedTheme)) {
        return savedTheme;
      }
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = window.document.documentElement;

    // Xóa tất cả theme classes cũ
    root.classList.remove("light", "dark");

    // Chỉ thêm dark class khi cần, light là mặc định
    if (theme === "dark") {
      root.classList.add("dark");
    }

    // Lưu vào localStorage
    localStorage.setItem(storageKey, theme);

    // Debug log
    console.log(`Theme applied: ${theme}`, root.className);
  }, [theme, storageKey]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setThemeValue = (newTheme) => {
    if (["light", "dark"].includes(newTheme)) {
      setTheme(newTheme);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme: setThemeValue,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext };

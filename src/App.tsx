import { useEffect } from "react";
import { Outlet } from "react-router";

import Header from "./components/Header";
import MobileNavBar from "./components/MobileNavBar";
import Sidebar from "./components/Sidebar";
import { applyTheme } from "./libs/theme";
import { useGlobalStore } from "./store/useGlobalStore";

export default function App() {
  const theme = useGlobalStore((state) => state.theme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <div className="h-screen w-full grid-cols-[auto_1fr] grid-rows-[auto_1fr] bg-neutral-50 sm:grid">
      <Header />
      <Sidebar />
      <main className="min-h-0 overflow-auto pb-28 sm:pb-0">
        <Outlet />
      </main>
      <MobileNavBar />
    </div>
  );
}

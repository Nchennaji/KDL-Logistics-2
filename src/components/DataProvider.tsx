import React, { createContext, useContext, useEffect, useState } from "react";
import { SiteData } from "../types";

export const DataContext = createContext<{ data: SiteData | null }>({ data: null });

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<SiteData | null>(null);

  useEffect(() => {
    fetch("/api/cms")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load CMS data");
        return res.json();
      })
      .then((d) => {
        if (d.error) throw new Error(d.error);
        setData(d);
      })
      .catch((e) => console.error("Failed to load CMS data:", e));
  }, []);

  return <DataContext.Provider value={{ data }}>{children}</DataContext.Provider>;
};

export const useSiteData = () => useContext(DataContext);

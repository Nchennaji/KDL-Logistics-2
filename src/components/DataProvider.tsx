import React, { createContext, useContext, useEffect, useState } from "react";
import { SiteData } from "../types";
import { getSiteData } from "../lib/api";

export const DataContext = createContext<{ data: SiteData | null }>({ data: null });

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<SiteData | null>(null);

  useEffect(() => {
    getSiteData().then((d) => {
      setData(d as SiteData);
    });
  }, []);

  return <DataContext.Provider value={{ data }}>{children}</DataContext.Provider>;
};

export const useSiteData = () => useContext(DataContext);

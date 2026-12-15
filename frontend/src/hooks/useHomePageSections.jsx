

import { useQuery } from "@tanstack/react-query";
import { homePageSections } from "../api/apiCalling";

export const useHomePageSections = (key) => {
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const data = await homePageSections(key);
      return data;
    },

    staleTime: 30 * 60 * 1000,
  });
};
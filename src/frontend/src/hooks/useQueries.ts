import { useQuery } from "@tanstack/react-query";
import type { CompanyStats, Instrument } from "../backend.d";
import { useActor } from "./useActor";

export function useMarketData() {
  const { actor, isFetching } = useActor();
  return useQuery<Instrument[]>({
    queryKey: ["marketData"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMarketData();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useCompanyStats() {
  const { actor, isFetching } = useActor();
  return useQuery<CompanyStats>({
    queryKey: ["companyStats"],
    queryFn: async () => {
      if (!actor)
        return {
          yearsOfExperience: BigInt(0),
          assetsUnderManagement: 0,
          numberOfClients: BigInt(0),
        };
      return actor.getCompanyStats();
    },
    enabled: !!actor && !isFetching,
  });
}

import { useQuery } from "@tanstack/react-query";
import type { DummyUser } from "../types";
import { transformUsersToReport } from "../utils/transformer";

async function fetchCloudReport() {
  const res = await fetch("https://dummyjson.com/users?limit=6&select=id,firstName,lastName,company,address");
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json = await res.json();
  return transformUsersToReport(json.users as DummyUser[]);
}

export function useCloudReport() {
  return useQuery({
    queryKey: ["cloud-report"],
    queryFn: fetchCloudReport,
    staleTime: 5 * 60 * 1000,   // 5 min — instant on revisit
    gcTime: 10 * 60 * 1000,     // 10 min cache window
    retry: 2,
  });
}

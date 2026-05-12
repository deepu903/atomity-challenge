export type ClusterStatus = "healthy" | "warning" | "critical" | "optimized";
export type CloudProvider = "aws" | "gcp" | "azure";

export interface ClusterCost {
  id: string;
  name: string;
  provider: CloudProvider;
  region: string;
  computeCost: number;
  memoryCost: number;
  networkCost: number;
  totalInCluster: number;
  status: ClusterStatus;
  cpuUtilization: number;
  memUtilization: number;
  trend: number; // % change vs last period
}

export interface CloudBillingItem {
  id: string;
  service: string;
  provider: CloudProvider;
  cost: number;
  optimizedCost: number;
  savings: number;
  savingsPct: number;
  category: "compute" | "storage" | "network" | "database" | "monitoring";
}

export interface MergedClusterReport {
  cluster: ClusterCost;
  cloudBilling: CloudBillingItem[];
  totalCost: number;
  totalSavings: number;
  savingsPct: number;
}

export interface SummaryKPI {
  totalSpend: number;
  totalSavings: number;
  avgSavingsPct: number;
  clusterCount: number;
  optimizedCount: number;
}

// Raw API shape from DummyJSON /users
export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  address: { city: string; state: string };
  company: { name: string; department: string };
}

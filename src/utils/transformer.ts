import type {
  ClusterCost,
  CloudBillingItem,
  MergedClusterReport,
  SummaryKPI,
  DummyUser,
  ClusterStatus,
  CloudProvider,
} from "../types";

const PROVIDERS: CloudProvider[] = ["aws", "gcp", "azure"];
const REGIONS: Record<CloudProvider, string[]> = {
  aws: ["us-east-1", "eu-west-1", "ap-southeast-1"],
  gcp: ["us-central1", "europe-west1", "asia-east1"],
  azure: ["eastus", "westeurope", "southeastasia"],
};
const SERVICES = [
  { service: "EC2 / Compute Engine", category: "compute" as const },
  { service: "S3 / Cloud Storage", category: "storage" as const },
  { service: "RDS / Cloud SQL", category: "database" as const },
  { service: "CloudFront / CDN", category: "network" as const },
  { service: "CloudWatch / Stackdriver", category: "monitoring" as const },
];

function seededRand(seed: number, min: number, max: number): number {
  const x = Math.sin(seed) * 10000;
  const r = x - Math.floor(x);
  return Math.round(min + r * (max - min));
}

function statusFromUtil(cpu: number, mem: number): ClusterStatus {
  if (cpu > 85 || mem > 85) return "critical";
  if (cpu > 65 || mem > 65) return "warning";
  if (cpu < 35 && mem < 35) return "optimized";
  return "healthy";
}

export function transformUsersToReport(users: DummyUser[]): {
  reports: MergedClusterReport[];
  kpi: SummaryKPI;
} {
  const reports: MergedClusterReport[] = users.map((user, i) => {
    const seed = user.id * 137;
    const provider = PROVIDERS[i % 3];
    const regionList = REGIONS[provider];
    const region = regionList[i % regionList.length];

    const computeCost = seededRand(seed + 1, 800, 8000);
    const memoryCost = seededRand(seed + 2, 400, 4000);
    const networkCost = seededRand(seed + 3, 100, 900);
    const totalInCluster = computeCost + memoryCost + networkCost;
    const cpuUtil = seededRand(seed + 4, 20, 92);
    const memUtil = seededRand(seed + 5, 18, 88);
    const trend = seededRand(seed + 6, -18, 22);

    const cluster: ClusterCost = {
      id: `cluster-${user.id}`,
      name: `${user.company.department.toLowerCase().replace(/\s+/g, "-")}-${provider}`,
      provider,
      region,
      computeCost,
      memoryCost,
      networkCost,
      totalInCluster,
      status: statusFromUtil(cpuUtil, memUtil),
      cpuUtilization: cpuUtil,
      memUtilization: memUtil,
      trend,
    };

    const cloudBilling: CloudBillingItem[] = SERVICES.map((svc, j) => {
      const baseCost = seededRand(seed + j * 17, 300, 3500);
      const savingsPct = seededRand(seed + j * 7, 8, 42);
      const savings = Math.round((baseCost * savingsPct) / 100);
      return {
        id: `billing-${user.id}-${j}`,
        service: svc.service,
        provider,
        cost: baseCost,
        optimizedCost: baseCost - savings,
        savings,
        savingsPct,
        category: svc.category,
      };
    });

    const totalCloud = cloudBilling.reduce((a, b) => a + b.cost, 0);
    const totalSavings = cloudBilling.reduce((a, b) => a + b.savings, 0);
    const totalCost = totalInCluster + totalCloud;
    const savingsPct = Math.round((totalSavings / totalCost) * 100);

    return { cluster, cloudBilling, totalCost, totalSavings, savingsPct };
  });

  const kpi: SummaryKPI = {
    totalSpend: reports.reduce((a, r) => a + r.totalCost, 0),
    totalSavings: reports.reduce((a, r) => a + r.totalSavings, 0),
    avgSavingsPct: Math.round(
      reports.reduce((a, r) => a + r.savingsPct, 0) / reports.length
    ),
    clusterCount: reports.length,
    optimizedCount: reports.filter((r) => r.cluster.status === "optimized")
      .length,
  };

  return { reports, kpi };
}

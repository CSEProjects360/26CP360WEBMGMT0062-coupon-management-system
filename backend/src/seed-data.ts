import fs from 'node:fs';
import path from 'node:path';

export interface SeedConfig {
  admin: {
    email: string;
    password: string;
    displayName: string;
    role: string;
  };
  categories: string[];
  departments: string[];
  records: Array<{
    title: string;
    description: string;
    status: string;
  }>;
  transactions: Array<{
    type: string;
    amount: number;
    note: string;
  }>;
  domainEntities?: Array<{
    name: string;
    plural: string;
    route: string;
    seed: Array<Record<string, unknown>>;
  }>;
}

export function loadSeedConfig(): SeedConfig {
  const seedPath = path.join(process.cwd(), 'config', 'seed.json');
  return JSON.parse(fs.readFileSync(seedPath, 'utf8')) as SeedConfig;
}

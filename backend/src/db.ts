import 'reflect-metadata';
import { DataSource, EntitySchema } from 'typeorm';

export interface Role {
  id: string;
  name: string;
  description: string;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  passwordHash: string;
  roleId: string;
}

export interface NamedEntity {
  id: string;
  name: string;
  description: string;
}

export interface RecordItem {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  departmentId: string;
  status: string;
}

export interface TransactionItem {
  id: string;
  recordId: string;
  type: string;
  amount: number;
  note: string;
  createdAt: Date;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string | null;
  payload: Record<string, unknown> | null;
  timestamp: Date;
}

export interface DomainItem {
  id: string;
  entity: string;
  title: string;
  status: string;
  payload: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const RoleSchema = new EntitySchema<Role>({
  name: 'Role',
  tableName: 'roles',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    name: { type: String, unique: true },
    description: { type: String, default: '' }
  }
});

const UserSchema = new EntitySchema<User>({
  name: 'User',
  tableName: 'users',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    email: { type: String, unique: true },
    displayName: { type: String, name: 'display_name' },
    passwordHash: { type: String, name: 'password_hash' },
    roleId: { type: String, name: 'role_id' }
  }
});

const namedColumns = {
  id: { type: 'uuid', primary: true, generated: 'uuid' },
  name: { type: String, unique: true },
  description: { type: String, default: '' }
} as const;

const CategorySchema = new EntitySchema<NamedEntity>({
  name: 'Category',
  tableName: 'categories',
  columns: namedColumns
});

const DepartmentSchema = new EntitySchema<NamedEntity>({
  name: 'Department',
  tableName: 'departments',
  columns: namedColumns
});

const RecordSchema = new EntitySchema<RecordItem>({
  name: 'RecordItem',
  tableName: 'records',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    title: { type: String },
    description: { type: String, default: '' },
    categoryId: { type: String, name: 'category_id' },
    departmentId: { type: String, name: 'department_id' },
    status: { type: String, default: 'active' }
  }
});

const TransactionSchema = new EntitySchema<TransactionItem>({
  name: 'TransactionItem',
  tableName: 'transactions',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    recordId: { type: String, name: 'record_id' },
    type: { type: String },
    amount: { type: 'float' },
    note: { type: String, default: '' },
    createdAt: { type: Date, name: 'created_at', createDate: true }
  }
});

const AuditLogSchema = new EntitySchema<AuditLog>({
  name: 'AuditLog',
  tableName: 'audit_logs',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    actor: { type: String },
    action: { type: String },
    entity: { type: String },
    entityId: { type: String, nullable: true, name: 'entity_id' },
    payload: { type: 'simple-json', nullable: true },
    timestamp: { type: Date, createDate: true }
  }
});

const DomainItemSchema = new EntitySchema<DomainItem>({
  name: 'DomainItem',
  tableName: 'domain_items',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    entity: { type: String },
    title: { type: String },
    status: { type: String, default: 'active' },
    payload: { type: 'simple-json' },
    createdAt: { type: Date, name: 'created_at', createDate: true },
    updatedAt: { type: Date, name: 'updated_at', updateDate: true }
  }
});

export const schemas = {
  Role: RoleSchema,
  User: UserSchema,
  Category: CategorySchema,
  Department: DepartmentSchema,
  RecordItem: RecordSchema,
  TransactionItem: TransactionSchema,
  AuditLog: AuditLogSchema,
  DomainItem: DomainItemSchema
};

const dbType = process.env.DB_TYPE || 'postgres';

export const appDataSource = new DataSource(
  dbType === 'sqlite'
    ? {
        type: 'sqlite',
        database: process.env.DB_SQLITE_PATH || './app.sqlite',
        entities: Object.values(schemas),
        synchronize: true
      }
    : {
        type: dbType as 'postgres' | 'mysql',
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || (dbType === 'mysql' ? 3306 : 5432)),
        username: process.env.DB_USER || (dbType === 'mysql' ? 'root' : 'postgres'),
        password: process.env.DB_PASSWORD || (dbType === 'mysql' ? 'mysql' : 'postgres'),
        database: process.env.DB_NAME || 'student_factory',
        entities: Object.values(schemas),
        synchronize: true
      }
);

export async function connectDatabase() {
  if (!appDataSource.isInitialized) {
    await initializeWithRetry();
  }
  return appDataSource;
}

async function initializeWithRetry() {
  const maxAttempts = Number(process.env.DB_CONNECT_ATTEMPTS || 30);
  const delayMs = Number(process.env.DB_CONNECT_DELAY_MS || 2000);

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await appDataSource.initialize();
      return;
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[database] connection attempt ${attempt}/${maxAttempts} failed: ${message}`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

import bcrypt from 'bcryptjs';
import { connectDatabase, schemas } from './db';
import { loadSeedConfig } from './seed-data';

async function seed() {
  const db = await connectDatabase();
  const config = loadSeedConfig();
  const roles = db.getRepository(schemas.Role);
  const users = db.getRepository(schemas.User);
  const categories = db.getRepository(schemas.Category);
  const departments = db.getRepository(schemas.Department);
  const records = db.getRepository(schemas.RecordItem);
  const transactions = db.getRepository(schemas.TransactionItem);
  const audit = db.getRepository(schemas.AuditLog);
  const domainItems = db.getRepository(schemas.DomainItem);

  let adminRole = await roles.findOne({ where: { name: config.admin.role } });
  if (!adminRole) {
    adminRole = await roles.save(roles.create({ name: config.admin.role, description: 'System administrator' }));
  }

  const existingAdmin = await users.findOne({ where: { email: config.admin.email } });
  if (!existingAdmin) {
    await users.save(users.create({
      email: config.admin.email,
      displayName: config.admin.displayName,
      passwordHash: await bcrypt.hash(config.admin.password, 10),
      roleId: adminRole.id
    }));
  }

  for (const name of config.categories) {
    if (!(await categories.findOne({ where: { name } }))) {
      await categories.save(categories.create({ name, description: `${name} category` }));
    }
  }

  for (const name of config.departments) {
    if (!(await departments.findOne({ where: { name } }))) {
      await departments.save(departments.create({ name, description: `${name} department` }));
    }
  }

  const firstCategory = await categories.findOneByOrFail({});
  const firstDepartment = await departments.findOneByOrFail({});
  if ((await records.count()) === 0) {
    for (const item of config.records) {
      await records.save(records.create({
        ...item,
        categoryId: firstCategory.id,
        departmentId: firstDepartment.id
      }));
    }
  }

  const firstRecord = await records.findOneByOrFail({});
  if ((await transactions.count()) === 0) {
    for (const item of config.transactions) {
      await transactions.save(transactions.create({
        ...item,
        recordId: firstRecord.id
      }));
    }
  }

  if ((await audit.count()) === 0) {
    await audit.save(audit.create({
      actor: config.admin.email,
      action: 'seed',
      entity: 'system',
      entityId: null,
      payload: { records: config.records.length }
    }));
  }

  for (const entity of config.domainEntities || []) {
    const existing = await domainItems.count({ where: { entity: entity.name } });
    if (existing > 0) continue;
    for (const payload of entity.seed || []) {
      const title = String(payload.title || payload.name || payload.displayName || payload.id || `${entity.name} Item`);
      const status = String(payload.status || payload.availability || payload.paymentStatus || 'active');
      await domainItems.save(domainItems.create({
        entity: entity.name,
        title,
        status,
        payload
      }));
    }
  }

  await db.destroy();
  console.log('[seed] completed');
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

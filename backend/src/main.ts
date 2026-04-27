import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import swaggerUi from 'swagger-ui-express';
import { connectDatabase, schemas } from './db';

const app = express();
const port = Number(process.env.BACKEND_PORT || 3000);
const jwtSecret = process.env.JWT_SECRET || 'change-me-in-production';

app.use(cors());
app.use(express.json());

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Coupon Management System API',
    version: '1.0.0'
  },
  paths: {
    '/api/health': { get: { summary: 'Health check' } },
    '/api/auth/login': { post: { summary: 'Admin login' } },
    '/api/categories': { get: { summary: 'List categories' }, post: { summary: 'Create category' } },
    '/api/departments': { get: { summary: 'List departments' }, post: { summary: 'Create department' } },
    '/api/records': { get: { summary: 'List records' }, post: { summary: 'Create record' } },
    '/api/transactions': { get: { summary: 'List transactions' }, post: { summary: 'Create transaction' } },
    '/api/domain/{entity}': { get: { summary: 'List domain entity rows' }, post: { summary: 'Create domain entity row' } },
    '/api/reports/summary': { get: { summary: 'Summary reports' } },
    '/api/audit-logs': { get: { summary: 'Audit log' } }
  }
};

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'coupon-management-system-api' }));
app.get('/api/docs-json', (_req, res) => res.json(swaggerSpec));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const db = await connectDatabase();
    const user = await db.getRepository(schemas.User).findOne({ where: { email: req.body.email } });
    if (!user || !(await bcrypt.compare(req.body.password || '', user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { sub: user.id, email: user.email, roleId: user.roleId },
      jwtSecret,
      { expiresIn: (process.env.JWT_EXPIRES_IN || '12h') as any }
    );
    return res.json({ accessToken: token, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
});

app.use('/api', authenticate);

registerNamedCrud('/categories', schemas.Category, 'category');
registerNamedCrud('/departments', schemas.Department, 'department');

app.get('/api/records', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.RecordItem);
    res.json(await listOrPaginate(repo, req));
  } catch (error) {
    next(error);
  }
});

app.post('/api/records', async (req, res, next) => {
  try {
    const db = await connectDatabase();
    const saved = await db.getRepository(schemas.RecordItem).save(db.getRepository(schemas.RecordItem).create(req.body) as any);
    await writeAudit(req, 'create', 'record', saved.id, saved);
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

app.get('/api/transactions', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.TransactionItem);
    res.json(await listOrPaginate(repo, req));
  } catch (error) {
    next(error);
  }
});

app.post('/api/transactions', async (req, res, next) => {
  try {
    const db = await connectDatabase();
    const saved = await db.getRepository(schemas.TransactionItem).save(db.getRepository(schemas.TransactionItem).create(req.body) as any);
    await writeAudit(req, 'create', 'transaction', saved.id, saved);
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

app.get('/api/domain/:entity', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.DomainItem);
    const rows = await repo.find({ where: { entity: req.params.entity }, order: { createdAt: 'DESC' } });
    res.json(rows.map((row: any) => ({ id: row.id, ...row.payload, status: row.status, title: row.title })));
  } catch (error) {
    next(error);
  }
});

app.post('/api/domain/:entity', async (req, res, next) => {
  try {
    const db = await connectDatabase();
    const repo = db.getRepository(schemas.DomainItem);
    const payload = req.body || {};
    const title = String(payload.title || payload.name || payload.displayName || `${req.params.entity} Item`);
    const status = String(payload.status || 'active');
    const saved = await repo.save(repo.create({ entity: req.params.entity, title, status, payload }) as any);
    await writeAudit(req, 'create', req.params.entity, saved.id, payload);
    res.status(201).json({ id: saved.id, ...payload, status, title });
  } catch (error) {
    next(error);
  }
});

app.get('/api/users', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.User);
    const result = await listOrPaginate(repo, req);
    if (Array.isArray(result)) return res.json(result.map(sanitizeUser));
    return res.json({ ...result, data: result.data.map(sanitizeUser) });
  } catch (error) {
    next(error);
  }
});

app.get('/api/roles', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.Role);
    res.json(await listOrPaginate(repo, req));
  } catch (error) {
    next(error);
  }
});

app.get('/api/reports/summary', async (_req, res, next) => {
  try {
    const db = await connectDatabase();
    res.json({
      records: await db.getRepository(schemas.RecordItem).count(),
      categories: await db.getRepository(schemas.Category).count(),
      departments: await db.getRepository(schemas.Department).count(),
      transactions: await db.getRepository(schemas.TransactionItem).count()
      ,
      domainItems: await db.getRepository(schemas.DomainItem).count()
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/audit-logs', async (req, res, next) => {
  try {
    const repo = (await connectDatabase()).getRepository(schemas.AuditLog);
    res.json(await listOrPaginate(repo, req, { timestamp: 'DESC' }));
  } catch (error) {
    next(error);
  }
});

app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: error.message || 'Internal server error' });
});

connectDatabase().then(() => {
  app.listen(port, () => {
    console.log(`[api] Coupon Management System plain Node.js API running on ${port}`);
  });
}).catch((error) => {
  console.error(error);
  process.exit(1);
});

function registerNamedCrud(path: string, schema: typeof schemas.Category, entity: string) {
  app.get(`/api${path}`, async (req, res, next) => {
    try {
      const repo = (await connectDatabase()).getRepository(schema);
      res.json(await listOrPaginate(repo, req));
    } catch (error) {
      next(error);
    }
  });

  app.post(`/api${path}`, async (req, res, next) => {
    try {
      const db = await connectDatabase();
      const repo = db.getRepository(schema);
      const saved = await repo.save(repo.create(req.body) as any);
      await writeAudit(req, 'create', entity, saved.id, saved);
      res.status(201).json(saved);
    } catch (error) {
      next(error);
    }
  });
}

async function listOrPaginate<T extends object>(repo: any, req: Request, order: Record<string, 'ASC' | 'DESC'> = {}) {
  const page = req.query.page ? Number(req.query.page) : null;
  const limit = req.query.limit ? Number(req.query.limit) : 10;
  if (!page) return repo.find({ order });
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
  const [data, total] = await repo.findAndCount({
    order,
    skip: (safePage - 1) * safeLimit,
    take: safeLimit
  });
  return {
    data,
    meta: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.max(1, Math.ceil(total / safeLimit))
    }
  };
}

function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({ message: 'Missing token' });
  try {
    (req as any).user = jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

async function writeAudit(req: Request, action: string, entity: string, entityId: string, payload: unknown) {
  const user = (req as any).user;
  const repo = (await connectDatabase()).getRepository(schemas.AuditLog);
  await repo.save(repo.create({
    actor: user?.email || 'system',
    action,
    entity,
    entityId,
    payload: payload as Record<string, unknown>
  }));
}

function sanitizeUser(user: any) {
  const { passwordHash, ...safe } = user;
  return safe;
}

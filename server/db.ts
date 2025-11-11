import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, routes, technicians, serviceOrders, routeStops, Route, Technician, ServiceOrder, RouteStop } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Routes queries
export async function createRoute(data: typeof routes.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(routes).values(data);
  return result;
}

export async function getRoutes() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(routes).orderBy(desc(routes.createdAt));
}

export async function getRouteById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(routes).where(eq(routes.id, id));
  return result.length > 0 ? result[0] : null;
}

export async function updateRoute(id: number, data: Partial<typeof routes.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(routes).set(data).where(eq(routes.id, id));
}

export async function deleteRoute(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(routes).where(eq(routes.id, id));
}

// Technicians queries
export async function createTechnician(data: typeof technicians.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(technicians).values(data);
}

export async function getTechnicians() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(technicians).orderBy(desc(technicians.createdAt));
}

export async function getTechnicianById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(technicians).where(eq(technicians.id, id));
  return result.length > 0 ? result[0] : null;
}

export async function updateTechnician(id: number, data: Partial<typeof technicians.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(technicians).set(data).where(eq(technicians.id, id));
}

export async function deleteTechnician(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(technicians).where(eq(technicians.id, id));
}

// Service Orders queries
export async function createServiceOrder(data: typeof serviceOrders.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(serviceOrders).values(data);
}

export async function getServiceOrders() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(serviceOrders).orderBy(desc(serviceOrders.createdAt));
}

export async function getServiceOrderById(id: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(serviceOrders).where(eq(serviceOrders.id, id));
  return result.length > 0 ? result[0] : null;
}

export async function updateServiceOrder(id: number, data: Partial<typeof serviceOrders.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(serviceOrders).set(data).where(eq(serviceOrders.id, id));
}

export async function deleteServiceOrder(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(serviceOrders).where(eq(serviceOrders.id, id));
}

// Route Stops queries
export async function createRouteStop(data: typeof routeStops.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(routeStops).values(data);
}

export async function getRouteStops(routeId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(routeStops).where(eq(routeStops.routeId, routeId));
}

export async function deleteRouteStop(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(routeStops).where(eq(routeStops.id, id));
}

import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  routes: router({
    list: publicProcedure.query(() => db.getRoutes()),
    getById: publicProcedure.input(z.number()).query(({ input }) => db.getRouteById(input)),
    create: protectedProcedure
      .input(z.object({
        title: z.string(),
        technicianId: z.number(),
        originAddress: z.string(),
        destinationAddress: z.string(),
        priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
        distance: z.string().optional(),
        estimatedTime: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(({ input }) => db.createRoute({
        title: input.title,
        technicianId: input.technicianId,
        originAddress: input.originAddress,
        destinationAddress: input.destinationAddress,
        priority: input.priority || "medium",
        distance: input.distance,
        estimatedTime: input.estimatedTime,
        description: input.description,
        status: "pending",
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "in_progress", "completed"]).optional(),
        priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
        title: z.string().optional(),
      }))
      .mutation(({ input }) => db.updateRoute(input.id, input)),
    delete: protectedProcedure.input(z.number()).mutation(({ input }) => db.deleteRoute(input)),
  }),

  technicians: router({
    list: publicProcedure.query(() => db.getTechnicians()),
    getById: publicProcedure.input(z.number()).query(({ input }) => db.getTechnicianById(input)),
    create: protectedProcedure
      .input(z.object({
        name: z.string(),
        phone: z.string().optional(),
        specialty: z.string(),
        status: z.enum(["active", "inactive", "on_route"]).optional(),
      }))
      .mutation(({ input }) => db.createTechnician({
        name: input.name,
        phone: input.phone,
        specialty: input.specialty,
        status: input.status || "active",
        isActive: true,
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["active", "inactive", "on_route"]).optional(),
        name: z.string().optional(),
        specialty: z.string().optional(),
      }))
      .mutation(({ input }) => db.updateTechnician(input.id, input)),
    delete: protectedProcedure.input(z.number()).mutation(({ input }) => db.deleteTechnician(input)),
  }),

  serviceOrders: router({
    list: publicProcedure.query(() => db.getServiceOrders()),
    getById: publicProcedure.input(z.number()).query(({ input }) => db.getServiceOrderById(input)),
    create: protectedProcedure
      .input(z.object({
        orderNumber: z.string(),
        function: z.string(),
        productModel: z.string().optional(),
        city: z.string(),
        description: z.string().optional(),
        estimatedTime: z.string().optional(),
        materials: z.string().optional(),
      }))
      .mutation(({ input }) => db.createServiceOrder({
        orderNumber: input.orderNumber,
        function: input.function,
        productModel: input.productModel,
        city: input.city,
        description: input.description,
        estimatedTime: input.estimatedTime,
        materials: input.materials,
        openDate: new Date(),
      })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        function: z.string().optional(),
        city: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(({ input }) => db.updateServiceOrder(input.id, input)),
    delete: protectedProcedure.input(z.number()).mutation(({ input }) => db.deleteServiceOrder(input)),
  }),
});

export type AppRouter = typeof appRouter;

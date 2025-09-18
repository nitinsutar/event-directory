import { z } from 'zod'

export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  phone: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const vendorCreateSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  website: z.string().url().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  address: z.string().optional(),
  city: z.string().min(2),
  state: z.string().optional(),
  country: z.string().default('India'),
  pincode: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
})

export const vendorUpdateSchema = vendorCreateSchema.partial()

export const ballroomCreateSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  length: z.number().positive(),
  width: z.number().positive(),
  height: z.number().positive().optional(),
  capacity: z.number().positive().optional(),
  priceMin: z.number().positive().optional(),
  priceMax: z.number().positive().optional(),
  amenities: z.array(z.string()).default([]),
  pillars: z.array(z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
  })).optional(),
  doors: z.array(z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
  })).optional(),
})

export const leadCreateSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  eventDate: z.string().datetime().optional(),
  guestCount: z.number().positive().optional(),
  budget: z.number().positive().optional(),
  message: z.string().optional(),
  vendorId: z.string(),
  ballroomId: z.string().optional(),
  metadata: z.record(z.any()).optional(),
})

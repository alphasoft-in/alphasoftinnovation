import { pgTable, serial, text, timestamp, varchar, integer, boolean } from 'drizzle-orm/pg-core';

export const contacts = pgTable('contacts', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  message: text('message').notNull(),
  source: varchar('source', { length: 50 }).default('web_form'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const scans = pgTable('scans', {
  id: serial('id').primaryKey(),
  url: varchar('url', { length: 500 }).notNull(),
  score: varchar('score', { length: 10 }),
  issues: text('issues'), // JSON stringified issues
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const claims = pgTable('claims', {
  id: serial('id').primaryKey(),
  documentType: varchar('document_type', { length: 50 }).notNull(),
  documentNumber: varchar('document_number', { length: 50 }).notNull(),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  address: varchar('address', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  
  // Identificación del Bien
  goodsType: varchar('goods_type', { length: 20 }).notNull(), // 'producto' or 'servicio'
  claimedAmount: varchar('claimed_amount', { length: 50 }),
  goodsDescription: text('goods_description').notNull(),

  // Detalle de Reclamo
  claimType: varchar('claim_type', { length: 50 }).notNull(), // 'reclamo' or 'queja'
  incidentDate: varchar('incident_date', { length: 20 }).notNull(),
  details: text('details').notNull(),
  request: text('request').notNull(),
  
  status: varchar('status', { length: 50 }).default('pending').notNull(),
  
  // Uso exclusivo de la empresa
  providerResponseDate: varchar('provider_response_date', { length: 50 }),
  providerResponse: text('provider_response'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Portal de Clientes: Clientes, OTPs, Servicios Contratados y Pagos
export const clients = pgTable('clients', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  ruc: varchar('ruc', { length: 20 }),
  phone: varchar('phone', { length: 30 }),
  culqiCustomerId: varchar('culqi_customer_id', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientOtps = pgTable('client_otps', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull(),
  code: varchar('code', { length: 10 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  used: boolean('used').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientServices = pgTable('client_services', {
  id: serial('id').primaryKey(),
  clientId: integer('client_id').notNull(),
  serviceName: varchar('service_name', { length: 255 }).notNull(),
  planType: varchar('plan_type', { length: 100 }).default('Mensual').notNull(), // Mensual, Anual, Único
  amountCents: integer('amount_cents').notNull(), // En céntimos (ej: 35000 = S/ 350.00)
  currency: varchar('currency', { length: 10 }).default('PEN').notNull(),
  status: varchar('status', { length: 50 }).default('active').notNull(), // active, pending_payment, suspended
  nextRenewalDate: timestamp('next_renewal_date').notNull(),
  autoRenew: boolean('auto_renew').default(false).notNull(),
  culqiCardId: varchar('culqi_card_id', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clientPayments = pgTable('client_payments', {
  id: serial('id').primaryKey(),
  clientId: integer('client_id').notNull(),
  serviceId: integer('service_id').notNull(),
  amountCents: integer('amount_cents').notNull(),
  currency: varchar('currency', { length: 10 }).default('PEN').notNull(),
  culqiChargeId: varchar('culqi_charge_id', { length: 100 }),
  status: varchar('status', { length: 50 }).default('paid').notNull(),
  paidAt: timestamp('paid_at').defaultNow().notNull(),
});

export const catalogItems = pgTable('catalog_items', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).notNull(),
  category: varchar('category', { length: 100 }).default('Software').notNull(),
  description: text('description'),
  defaultPlan: varchar('default_plan', { length: 50 }).default('Mensual').notNull(),
  defaultPriceCents: integer('default_price_cents').notNull(),
  active: boolean('active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

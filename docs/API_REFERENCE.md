# Munga & Brothers API Documentation

**Base URL**: `/api/v1`

## Authentication
- `POST /auth/login` - Login for Admin, Manager (Drivers have no login - SMS only)
- `POST /auth/register` - Admin only
- `POST /auth/logout`
- `GET /auth/me`

## Users
- `GET /users` - Admin only
- `GET /users/:id` - Admin only
- `PATCH /users/:id` - Admin only

## Drivers
- `GET /drivers` - Admin & Manager
- `GET /drivers/:id` - Admin & Manager
- `POST /drivers` - Admin & Manager
- `PATCH /drivers/:id` - Admin & Manager

## Trucks
- `GET /trucks` - Admin & Manager
- `GET /trucks/:id` - Admin & Manager
- `POST /trucks` - Admin & Manager
- `PATCH /trucks/:id` - Admin & Manager

## Materials
- `GET /materials` - Admin & Manager
- `GET /materials/:id` - Admin & Manager
- `POST /materials` - Admin & Manager
- `PATCH /materials/:id` - Admin & Manager

## Orders
- `POST /orders` - Manager & Admin
- `GET /orders` - Admin & Manager (filter by `status`, `customerPhone`)
- `GET /orders/:id` - Admin & Manager
- `PATCH /orders/:id/cancel` - Admin & Manager

## Dispatch (Managed by Manager/Admin)
- `POST /deliveries/assign` - `{ orderId, driverId, truckId }` → Admin & Manager
- `GET /deliveries/pending` - Admin & Manager
- `GET /deliveries/:id` - Admin & Manager
- `PATCH /deliveries/:id/status` - Admin & Manager update delivery status on the driver's behalf, typically after a phone/SMS confirmation from the driver

## Reports
- `GET /sms-logs` - Admin only
- `GET /activity-logs` - Admin only

## Drivers Have No API Access
Drivers never authenticate and never call this API. They are notified of assignments and status changes via SMS only; a Manager or Admin performs all delivery updates on their behalf.

## Protected by JWT + Role Middleware

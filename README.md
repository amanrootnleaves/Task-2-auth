# GraphQL Authentication & Vehicle Management API

A GraphQL API built with Node.js, TypeScript, GraphQL Yoga, Prisma ORM, PostgreSQL, JWT Authentication, and bcrypt. It supports user authentication along with vehicle CRUD operations using GraphQL relationships.

## Tech Stack

- Node.js
- TypeScript
- GraphQL Yoga
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcrypt
- Zod Validation

## Features

- User Signup
- User Signin
- Password hashing using bcrypt
- JWT Authentication
- Protected `me` query
- Vehicle CRUD operations
- One-to-Many relationship (User ↔ Vehicles)
- Users can manage only their own vehicles
- Input validation using Zod
- Prisma ORM with PostgreSQL

## How to Run Project

1. Clone the repository

```bash
git clone <repository-url>
cd auth-test-2
```

2. Install dependencies

```bash
pnpm install
```

3. Create a `.env` file in the project root

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_jwt_secret"
PORT=4000
```

4. Generate the Prisma Client

```bash
pnpm prisma generate
```

5. Apply database migrations

```bash
pnpm prisma migrate dev
```

6. Start the development server

```bash
pnpm dev
```

The GraphQL Playground will be available at:

```text
http://localhost:4000/graphql
```
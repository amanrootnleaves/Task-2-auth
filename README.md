# GraphQL Authentication API

A simple GraphQL Authentication API built with Node.js, TypeScript, GraphQL Yoga, Prisma ORM, PostgreSQL, JWT Authentication, and bcrypt.

## Tech Stack

- Node.js
- TypeScript
- GraphQL Yoga
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication
- bcrypt
- Zod Validation

## Features

- User Signup
- User Signin
- Password hashing using bcrypt
- JWT token generation
- JWT authentication middleware
- Protected `me` query
- Input validation using Zod
- PostgreSQL database integration with Prisma ORM

---

## Project Structure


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

3. Create `.env` file in the root directory and add required environment variables:

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_jwt_secret"
PORT=4000
```

4. Generate Prisma Client

```bash
pnpm prisma generate
```

5. Run database migrations

```bash
pnpm prisma migrate dev
```

6. Start the development server

```bash
pnpm dev
```

The GraphQL API will be available at:

```bash
http://localhost:4000/graphql
```

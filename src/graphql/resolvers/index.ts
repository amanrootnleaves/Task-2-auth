import { prisma } from "../../config/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/jwt.js";
import { signupSchema, signinSchema } from "../../validation/auth.js";
import type { Context } from "../../context/index.js";
 

export const resolvers = {
  Query: {
    me: async (_: unknown, __: unknown, context: Context) => {
        console.log(context.userId);
      if (!context.userId) {
        throw new Error("Unauthorized");
      }

      const user = await context.prisma.user.findUnique({
        where: {
          id: context.userId,
        },
        select: {
          id: true,
          name: true,
          email: true,
        },
      });
      if(!user) {
        throw new Error("User not found!")
      }
      return user;
    },
  },
  Mutation: {
    signup: async (
      _: unknown,
      args: { name: string; email: string; password: string },
    ) => {
      try {
        const validatedData = signupSchema.parse(args);

        const { name, email, password } = validatedData;

        const existingUser = await prisma.user.findUnique({
          where: { email },
        });

        if (existingUser) {
          throw new Error("Email already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
          data: {
            name,
            email,
            password: hashedPassword,
          },
        });
        const token = generateToken(user.id);

        return {
          message: "User created successfully",
          token,
        };
      } catch (error) {
        throw error;
      }
    },

    signin: async (_: unknown, args: { email: string; password: string }) => {
      const validatedData = signinSchema.parse(args);
      const { email, password } = validatedData;

      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        throw new Error("Email is not exists");
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        throw new Error("Incorrect password");
      }

      const token = generateToken(user.id);

      return {
        message: "Login successful",
        token,
      };
    },
  },
};

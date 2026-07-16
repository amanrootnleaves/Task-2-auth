import { prisma } from "../../config/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/jwt.js";
import { signupSchema, signinSchema } from "../../validation/auth.js";
import type { Context } from "../../context/index.js";

export const resolvers = {
  Query: {
    me: async (_: unknown, __: unknown, context: Context) => {
       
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
          vehicles:{
            select:{
              id:true,
              vehicleName:true,
              vehicleNumber:true,
              vehicleType:true
            }
          }
        },
      });
      if (!user) {
        throw new Error("User not found!");
      }
      return user;
    },

    myVehicles: async (_: unknown,__:unknown, context: Context) => {
      if (!context.userId) {
        throw new Error("Unauthorized");
      }
      const vehicles = await context.prisma.vehicle.findMany({
        where: {
          ownerId: context.userId,
        },
      });
      return vehicles;
    },
    vehicleById: async(_:unknown, args:{id:number},context:Context)=>{
      const {id} = args;
       if (!context.userId) {
        throw new Error("Unauthorized");
      }

      const vehicle = await context.prisma.vehicle.findUnique({
        where: { id },
      });

      if (!vehicle) {
        throw new Error("Vehicle not found");
      }
      if(vehicle.ownerId !== context.userId)
      {
        throw new Error("You can't access other's vehicle")
      }
      return vehicle;


    }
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
        throw new Error("User not found");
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

    createVehicle: async (
      __: unknown,
      args: { vehicleName: string; vehicleNumber: string; vehicleType: string },
      context: Context,
    ) => {
      const { vehicleName, vehicleNumber, vehicleType } = args;
      if (!context.userId) {
        throw new Error("Unauthorized");
      }
      const vehicleExistence = await context.prisma.vehicle.findUnique({
        where: {
          vehicleNumber,
        },
      });
      if (vehicleExistence) {
        throw new Error("Vehicle number already exists");
      }

      const vehicle = await context.prisma.vehicle.create({
        data: {
          vehicleName,
          vehicleNumber,
          vehicleType,
          ownerId: context.userId,
        },
      });

      return vehicle;
    },

    updateVehicle: async (
      _: unknown,
      args: {
        id: number;
        vehicleName?: string;
        vehicleNumber?: string;
        vehicleType?: string;
      },
      context: Context,
    ) => {
      const { id, vehicleName, vehicleNumber, vehicleType } = args;

      if (!context.userId) {
        throw new Error("Unauthorized");
      }

      const vehicle = await context.prisma.vehicle.findUnique({
        where: { id },
      });

      if (!vehicle) {
        throw new Error("Vehicle not found");
      }

      if (vehicle.ownerId !== context.userId) {
        throw new Error("You can only update your own vehicle");
      }

      if (vehicleNumber) {
        const existingVehicle = await context.prisma.vehicle.findUnique({
          where: {
            vehicleNumber,
          },
        });

        if (existingVehicle && existingVehicle.id !== id) {
          throw new Error("Vehicle number already exists");
        }
      }

      const updatedVehicle = await context.prisma.vehicle.update({
        where: { id },
        data: {
          vehicleName,
          vehicleNumber,
          vehicleType,
        },
      });

      return updatedVehicle;
    },

    deleteVehicle: async (
      _: unknown,
      args: { id: number },
      context: Context,
    ) => {
      const { id } = args;
      if (!context.userId) {
        throw new Error("Unauthorized");
      }

      const vehicle = await context.prisma.vehicle.findUnique({
        where: { id },
      });

      if (!vehicle) {
        throw new Error("Vehicle not found");
      }

      if (vehicle.ownerId !== context.userId) {
        throw new Error("You can only delete your own vehicle");
      }

      await context.prisma.vehicle.delete({
        where: {
          id,
        },
      });
      return  "Vehicle deleted successfully";
    },
  },
};

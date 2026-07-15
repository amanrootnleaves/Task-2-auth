import { prisma } from "../config/prisma.js";
import { verifyToken } from "../utils/verifyToken.js";

export type Context = {
  prisma: typeof prisma;
  userId: number | undefined;
};

export const context = async ({ request }: { request: Request }): Promise<Context> => {
    try{

    
  const authHeader = request.headers.get("authorization");

  let userId: number | undefined;

  if (authHeader) {
    const token = authHeader.replace("Bearer ", "");

    const decoded = await verifyToken(token) as {
      userId: number;
    };

    userId = decoded.userId;
  }

  return {
    prisma,
    userId,
  };
}
catch(err){
    throw new Error("Invalid token");
}
};
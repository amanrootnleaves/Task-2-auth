import 'dotenv/config'
import jwt from "jsonwebtoken"
interface TokenPayload {
  userId: number;
}
export const verifyToken = async (token:string)=>{

 return jwt.verify(
    token,
    process.env.JWT_SECRET as string
 )as TokenPayload;
}

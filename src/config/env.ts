import {z} from "zod";
import dotenv from "dotenv";
import { get } from "http";

//cargar las variables de entorno
dotenv.config(); 

const envSchema = z.object({
    PORT: z.string().default("4000").transform(val => parseInt(val, 10)),
    NODE_ENV: z.string().default("development"),
    CORS: z.string().default('*'), //estamos en modo de desarrollo, pregunta de examnen 
    //base de datos
    DB_HOST: z.string().default("localhost"),
    DB_PORT: z.string().default("3606").transform(val => parseInt(val, 10)),
    DB_NAME: z.string().min(1),
    DB_USER: z.string().default("root"),
    DB_PASS: z.string().default("root"), 

})

export const env = envSchema.parse(process.env); 
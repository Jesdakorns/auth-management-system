export const BASE_URL = process.env.BASE_URL as string;
export const BASE_PATH = process.env.BASE_PATH as string;

export const JWT_SECRET = process.env.JWT_SECRET as string;
export const DATABASE_URL = process.env.DATABASE_URL as string;

export const POSTGRES_USER = process.env.POSTGRES_USER as string;
export const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD as string;
export const POSTGRES_DB = process.env.POSTGRES_DB as string;
export const POSTGRES_HOST = process.env.POSTGRES_HOST as string;
export const POSTGRES_PORT = process.env.POSTGRES_PORT as string;

export const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
export const IS_TEST = process.env.NODE_ENV === "test";
export const IS_PRODUCTION = process.env.NODE_ENV === "production";

export const IS_BROWSER = typeof window !== "undefined";
export const IS_SERVER = typeof window === "undefined";

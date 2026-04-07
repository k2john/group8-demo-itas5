declare module "cors" {
  import type { RequestHandler } from "express";

  export interface CorsOptions {
    [key: string]: unknown;
  }

  const cors: (options?: CorsOptions) => RequestHandler;
  export default cors;
}

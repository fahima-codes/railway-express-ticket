declare module 'cors' {
  type Origin =
    | boolean
    | string
    | RegExp
    | Array<boolean | string | RegExp>;

  interface CorsOptions {
    origin?: Origin;
    methods?: string | string[];
    allowedHeaders?: string | string[];
    exposedHeaders?: string | string[];
    credentials?: boolean;
    maxAge?: number;
    preflightContinue?: boolean;
    optionsSuccessStatus?: number;
  }

  export default function cors(
    options?: CorsOptions,
  ): (req: unknown, res: unknown, next: (err?: unknown) => void) => void;
}

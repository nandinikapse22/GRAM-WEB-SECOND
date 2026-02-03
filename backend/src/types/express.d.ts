import { Document } from 'mongoose';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        username: string;
        siteCode: string;
      };
    }

    interface AuthenticatedRequest extends Request {
      user: {
        id: string;
        username: string;
        siteCode: string;
      };
    }
  }
}

export {};

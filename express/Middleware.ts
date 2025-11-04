import { Request, Response, NextFunction } from 'express';
import { InertiaExpressAdapter } from './Adapter';

/**
 * Extend Express Request to include inertia
 */
declare module 'express-serve-static-core' {
  interface Request {
    inertia: InertiaExpressAdapter;
  }
  interface Response {
    inertia(component: string, props?: Record<string, any>): void;
  }
}

export class InertiaExpressMiddleware {
	static async apply(req: Request, res: Response, next: NextFunction) {
		const inertia = new InertiaExpressAdapter({
			version: '1',
		});

        /** Globally shared props */
		inertia.share({
			applicationName: 'Express Inertia App',
		});

		req.inertia = inertia;

		res.inertia = (component: string, props: Record<string, any> = {}) => {
			return inertia.render(req, res, component, props);
		};

		next();
	}
}
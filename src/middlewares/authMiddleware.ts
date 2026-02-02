import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const apiKey = req.headers['x-api-key'] || req.query.apiKey;

    // Checking for 'secret-key' as the API key
    if (apiKey && apiKey === 'secret-key') {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized: Invalid or missing API Key' });
    }
};

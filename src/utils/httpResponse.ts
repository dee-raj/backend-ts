import { Response } from 'express';

type Status = 'success' | 'fail' | 'error';

interface ApiResponse<T = any> {
    status: Status;
    data?: T;
    message: string;
    redirect_url?: string;
}

const httpResponse = {
    informational(res: Response, message: string): Response {
        return res.status(100).json({ status: 'success', message });
    },

    send<M>(res: Response, message: M): Response {
        return res.send({ status: 'success', message });
    },

    success<T>(res: Response, data: T, message = 'Success'): Response {
        return res.status(200).json({ status: 'success', data, message });
    },

    created<T>(res: Response, data: T, message = 'Resource created'): Response {
        return res.status(201).json({ status: 'success', data, message });
    },

    redirect(res: Response, url: string, message = 'Redirecting'): Response {
        return res.status(302).json({ status: 'success', message, redirect_url: url });
    },

    badRequest(res: Response, message = 'Bad request'): Response {
        return res.status(400).json({ status: 'fail', message });
    },

    unauthorized(res: Response, message = 'Unauthorized'): Response {
        return res.status(401).json({ status: 'fail', message });
    },

    forbidden(res: Response, message = 'Forbidden'): Response {
        return res.status(403).json({ status: 'fail', message });
    },

    notFound(res: Response, message = 'Not found'): Response {
        return res.status(404).json({ status: 'fail', message });
    },

    conflict(res: Response, message = 'Conflict'): Response {
        return res.status(409).json({ status: 'fail', message });
    },

    internalServerError(res: Response, message = 'Internal Server Error'): Response {
        return res.status(500).json({ status: 'error', message });
    },

    serviceUnavailable(res: Response, message = 'Service Unavailable'): Response {
        return res.status(503).json({ status: 'error', message });
    }
};

export default httpResponse;

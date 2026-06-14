export const responseFormatter = (handler) => {
    return async (req, res, next) => {
        const result = await handler(req, res, next);
        if (res.headersSent)
            return;
        return res.status(result?.meta?.statuscode || 200).json({
            success: true,
            message: result.message || 'Request successful',
            data: result.data || result,
            meta: result.meta || {}
        });
    };
};
export default responseFormatter;
//# sourceMappingURL=response-formatter.middleware.js.map
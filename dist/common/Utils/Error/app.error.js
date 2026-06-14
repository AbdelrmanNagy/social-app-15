export class HttpAppError extends Error {
    statuscode;
    code;
    details;
    constructor(message = 'An error occurred', statuscode = 500, code = 'INTERNAL_ERROR', details = null) {
        super(message);
        this.statuscode = statuscode;
        this.code = code;
        this.details = details;
        this.statuscode = statuscode;
        this.code = code;
        this.details = details;
    }
}
//# sourceMappingURL=app.error.js.map
export class HttpAppError extends Error {
   
    constructor(message = 'An error occurred', public statuscode = 500, public code: string = 'INTERNAL_ERROR', public details: any = null) {
        super(message);
        this.statuscode = statuscode;
        this.code = code;
        this.details = details;
    }
}
export interface IUser {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    age?: number;
    phoneNumber?: string;
}
export interface IHttpAppError {
    statuscode: number;
    code: string;
    message: string;
    details: any;
    stack?: string;
}
//# sourceMappingURL=interface.types.d.ts.map
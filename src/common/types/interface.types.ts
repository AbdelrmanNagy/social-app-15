export interface IUser {
    _id: Types.ObjectId
    firstName: string;
    lastName: string;
    email: string;
    age?: number;
    phoneNumber?: string;
    profilePicture?: string;
    coverPictures?: string[];
    isEmailVerified?: boolean;
    OTPs?: {
        value: string;
        expireAt: Date;
        channel: string;
    }[];
    workExperience?: {
        company: string;
        position: string;
        startDate: Date;
        endDate: Date;
        currentlyWorking: boolean;
    }[];
}

export interface IHttpAppError {
    statusCode: number
    code: string;
    details: unknown;
    message: string
   
}
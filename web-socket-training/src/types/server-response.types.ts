export interface IUser {
    name: string;
};

export interface ISuccessResponse {
    type: 'SUCCESS';
    user: IUser;
};

export interface IErrorResponse {
    type: 'ERROR';
    message: string;
};

export type ServerResponse = 
    | ISuccessResponse
    | IErrorResponse;
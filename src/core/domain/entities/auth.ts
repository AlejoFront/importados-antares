
export interface IUser {
    email: string;
    password?: string;
}

export interface IAuth {
    isAuthenticated: boolean;
    isLoading: boolean;
}
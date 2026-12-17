export namespace AuthModel {
    export type Role = "admin" | "participant" | "user";

    export type RegisterForm = {
        email: string;
        password: string;
        firstname: string;
        lastname: string;
        role: Role;
    };

    export type LoginForm = {
        email: string;
        password: string;
    };
}

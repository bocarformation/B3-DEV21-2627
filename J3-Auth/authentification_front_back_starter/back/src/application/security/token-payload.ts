import { Role } from "../../domain/enums/role.enum";

export interface TokenPayload {
    userId: string; 
    role: Role;
    email: string;
}
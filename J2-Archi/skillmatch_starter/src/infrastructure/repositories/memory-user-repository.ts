import { User } from "../../domain/entities/user";
import { IUserRepository } from "../../domain/interfaces/user-repository";

export class MemoryUserRepository implements IUserRepository {
    private users: User[] = [];

    async findByEmail(email: string): Promise<User | null> {
        return this.users.find(u => u.props.email === email) ?? null;
    }

    async save(user: User): Promise<void> {
        this.users.push(user)
    }
}
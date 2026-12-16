import { User } from "../../domain/entities/user.entity";
import { IUserRepository } from "../../domain/interfaces/user-repository.interface";

export class MemoryUserRepository implements IUserRepository {
constructor(){}
    private users: User[] = [];

    async save(user: User): Promise<void> {
        this.users.push(user);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.users.find((user) => user.props.email === email) ?? null;
    }
    
   
}
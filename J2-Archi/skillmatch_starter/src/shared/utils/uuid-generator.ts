import { IIdGenerator } from "../../domain/interfaces/id-generator.interface";
import { randomUUID } from "node:crypto";

export class UuidGenerator implements IIdGenerator {

    
    generate(): string {
        return randomUUID();
    }
}


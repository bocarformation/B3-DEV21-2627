export class Skill {
    private readonly name: string
    private readonly validated: boolean

    constructor(name: string, validated: boolean) {
        if(!name || !name.trim()) {
            throw new Error("Skill name is required")
        }
        this.name = name.trim();
        this.validated = validated;
    }

    isValidated(){
        return this.validated;
    }

    public getName() {
        return this.name;
    }

    public equals(other: Skill){
        return this.name.toLowerCase() === other.name.toLowerCase();
    }
}
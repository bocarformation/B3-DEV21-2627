import { IsArray, IsNotEmpty, IsString } from "class-validator";

export class ProjectInputsDTO {
    @IsNotEmpty()
    @IsString()
    title:string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsArray()
    @IsString({each: true})
    skills: string[];
}


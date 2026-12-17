import { NextFunction, Request, Response } from "express";
import { RequestValidator } from "../utils/validate-request";
import { LoginUserDTO, RegisterUserDTO } from "../dto/auth.dto";
import container from "../config/dependency-injection";
import { ACCESS_TOKEN_COOKIE, accessTokenCookieOption } from "../config/auth-cookie";


export const register = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<any> => {
    try {
        const { errors, input } = await RequestValidator(RegisterUserDTO, req.body);

        if (errors) {
            return res.jsonError(errors, 400);
        }

        const id = await container.resolve("registerUserUseCase").execute({
            email: input.email,
            password: input.password,
            firstname: input.firstname,
            lastname: input.lastname,
            role: input.role
        });

        return res.jsonSuccess({ id }, 201);

    } catch (error) {
        if (error instanceof Error && error.message === "Email already exists") {
            return res.jsonError("Cet email est déjà utilisé", 409);
        }
        next(error);
    }
};

export const login = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<any> => {
    try {

        const { errors, input } = await RequestValidator(LoginUserDTO, req.body);

        if (errors) {
            return res.jsonError(errors, 400);
        }

        const {token, user} = await container.resolve("loginUserUseCase").execute({
            email: input.email,
            password: input.password
        });

        res.cookie(ACCESS_TOKEN_COOKIE, token, accessTokenCookieOption);
        return res.jsonSuccess(user); // LE TOKEN n'est plus dans le body de la réponse

    } catch (error) {

        if (error instanceof Error && error.message === "Wrong credentials") {
            return res.jsonError("Email ou mot de passe incorrect", 401);
        }
        next(error);
    }
};

// Derrière ça il y a authMiddlaware: req.user est déjà rempli depuis le middleware
export const me = (req: Request, res: Response) => {
    return res.jsonSuccess(req.user);
}

export const logout = (req: Request, res: Response) => {
    res.clearCookie(ACCESS_TOKEN_COOKIE,accessTokenCookieOption); // Les mêmes options qu'à la création

    return res.jsonSuccess(null);
}
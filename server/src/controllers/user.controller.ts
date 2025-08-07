import { NextFunction, Request, Response } from "express";
import userService from "../services/user.service";
import { UserViewModel } from "./viewmodels/user.viewmodel";

const getAllUsers = async (
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    try {
        const UserEntites = await userService.getUsers();
        const models = UserEntites.map(entity => ({
            id: entity.id,
            name: entity.name,
        }) as UserViewModel);
        return res.json(models);
    } catch (error) {
        next(error);
    }
};

export default {
    getAllUsers
};
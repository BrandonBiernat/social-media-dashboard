import userRepository from "../repositories/user.repository";
import type { UserEntity } from "./models/user.entity";

const getUsers = async (): Promise<UserEntity[]> => {
    const userRecords = userRepository.getAllUsers();
    const UserEntites = userRecords.map(user => ({
        id: user.id,
        name: user.name,
    }) as UserEntity);
    return UserEntites;
};

export default {
    getUsers
}
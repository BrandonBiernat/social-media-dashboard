import type { UserRecord } from "./models/user.record";

const getAllUsers = (): UserRecord[] => {
    return [
        { id: 1, name: 'Alice'},
        { id: 2, name: 'Bob'},
    ];
}

export default {
    getAllUsers
};
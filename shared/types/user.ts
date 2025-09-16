// This is shared between client & server
export interface UserDTO {
    id: string;
    name: string;
}

export type CreateUserRequest = {
    name: string;
};

export type CreateUserResponse = UserDTO;

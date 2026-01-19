export interface RegisterRequest{
    name: string;
    lastName: string;
    email: string;
    password: string;
}


export interface LoginRequest{
    email: string;
    password: string;
}


export interface AuthResponse{
    id: number;
    name: string;
    lastName: string;
    email: string;
    role: number;       // Admin=1;     User=2
    token: string;      
}


// Interfaz para la lista de usuarios del endpoint /getAll
export interface UserListItem{
    id: number;
    name: string;
    lastName: string;
    email: string;
    role: number;
}
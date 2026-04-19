export interface User {
    username: string;
    email: string;
    password: string;
    height: number;
    bornDate: Date;
    children?: [{ name: string, age: number, id: string }]
}

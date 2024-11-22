export interface User{
    id:string;
    userName: string;
    firstName:string;
    lastName:string;
    password:string;
    role:string;
    picture:string;
}

export const studentList:User[] = [
    {
        id:'1', 
        userName:"JD",
        firstName:"John", 
        lastName:"Doe",
        password:"123",
        role:"user",
        picture:"aaa"
    },
];
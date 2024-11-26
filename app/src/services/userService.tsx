import { User } from "../models/User";

export const getUserById = async (userId: string, port: number): Promise<User> =>{
    const apiUrl = `http://localhost:${port}/user/${userId}`;
    const response = await fetch(apiUrl,{
        method:"GET"
    })
    if (!response.ok) {
        throw new Error(`Error fetching recipe: ${response.status}`);
      }
    const user = await response.json();
    return user;
}
export async function checkUser(userName:string,password: string, port: number){
    const dataToSend = {username:userName,password:password};
    const apiUrl = `http://localhost:${port}/login`;
    const response = await fetch(apiUrl,{
        method:"POST",
        body:JSON.stringify(dataToSend)
    })
    if (!response.ok) {
        return;
    }
    const user = await response.json();
    return user;
}
export async function signUp(fn: string, ln: string, role: string, pic: string, userName:string,password: string, port: number){
    const dataToSend = {firstName:fn, lastName: ln, userName:userName,password:password, role: role, picture: pic};
    const apiUrl = `http://localhost:${port}/user`;
    const response = await fetch(apiUrl,{
        method:"POST",
        body:JSON.stringify(dataToSend)
    })
    if (!response.ok) {
        throw new Error(`Error creating user: ${response.status}`);
      }
    const user = await response.json();
    return user;
}
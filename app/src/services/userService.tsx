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
    const apiUrl = `http://localhost:${port}/login`;
    const response = await fetch(apiUrl,{
        method:"POST",
        body:JSON.stringify({
            username:userName,
            password:password
        })
    })
    if (!response.ok) {
        return;
    }
    const user = await response.json();
    return user;
}
export const signUp = async(fn: string, ln: string, r: string, pic: string, userName:string,pw: string, port: number): Promise<User>=>{
    const apiUrl = `http://localhost:${port}/user`;
    const response = await fetch(apiUrl,{
        method:"POST",
        headers: {
            'Content-Type': 'application/json',
          },
        body:JSON.stringify({
            userName:userName,
            firstName:fn, 
            lastName: ln, 
            password:pw, 
            role: r, 
            picture: pic
        }),
        credentials: 'omit', 
    })
    if (!response.ok) {
        throw new Error(`Error creating user: ${response.status}`);
      }
    const user = await response.json();
    return user;
}
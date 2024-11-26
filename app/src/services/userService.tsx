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
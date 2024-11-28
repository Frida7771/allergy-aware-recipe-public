import { useState, useEffect } from 'react';
import { getUserById } from '../services/userService';
import { User } from '../models/User';

const PORT = 3002;
export const useUser = (id: string) => {
  const [user, setUser] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedUser = await getUserById(id, PORT);
        setUser(fetchedUser);
      } catch {
        throw new Error('Failed to fetch the user data.');
      }
    };

    fetchData();
  }, [id]);
  return user;
};

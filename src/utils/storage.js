import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "users";

// Save all users
export const saveUsers = async (users) => {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Get all users
export const getUsers = async () => {
  const storedUsers = await AsyncStorage.getItem(USERS_KEY);
  return storedUsers ? JSON.parse(storedUsers) : [];
};

// Add new user
export const addUser = async (user) => {
  const users = await getUsers();
  users.push(user);
  await saveUsers(users);
};

// Find user by credentials
export const findUser = async (email, password) => {
  const users = await getUsers();
  return users.find((u) => u.email === email && u.password === password);
};

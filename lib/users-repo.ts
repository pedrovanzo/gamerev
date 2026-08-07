import { readEntities } from "./json-store";

export type User = {
  id: string;
  name: string;
  avatarURL: string;
};

const DATA_FILE = "users.json";

const seedUsers: User[] = [
  {
    id: "1",
    name: "Riko Tanaka",
    avatarURL: "https://i.pravatar.cc/150?u=riko-tanaka",
  },
  {
    id: "2",
    name: "Marcus Webb",
    avatarURL: "https://i.pravatar.cc/150?u=marcus-webb",
  },
  {
    id: "3",
    name: "Priya Nair",
    avatarURL: "https://i.pravatar.cc/150?u=priya-nair",
  },
];

function readUsers(): User[] {
  return readEntities<User>(DATA_FILE, seedUsers);
}

export function listUsers(): User[] {
  return readUsers();
}

export function getUserById(id: string): User | undefined {
  return readUsers().find((user) => user.id === id);
}

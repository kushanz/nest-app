import { Injectable } from '@nestjs/common';

export type User = {
  userId: number;
  username: string;
  password: string;
};

const users: User[] = [
  {
    userId: 1,
    username: 'john_doe',
    password: 'password123',
  },
];

@Injectable()
export class UsersService {
  findUserByName(username: string): User | undefined {
    return users.find((user) => user.username === username);
  }
}

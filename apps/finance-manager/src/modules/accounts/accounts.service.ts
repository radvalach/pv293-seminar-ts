import { Injectable } from '@nestjs/common';
import { RequestUserEntity } from '../users/entities/user.entity';
import { CreateAccountDto } from './dto/zod-dtos';
import { randomUUID } from 'node:crypto';

export interface Account {
  name: string;
  userId: string;
}

@Injectable()
export class AccountsService {
  constructor() {}

  accounts: Map<string, Account> = new Map([
    ['acc1', { name: 'acc1', userId: '1' }],
    ['acc2', { name: 'acc1', userId: '1' }],
    ['acc3', { name: 'acc1', userId: '1' }],
  ]);

  getAccounts() {
    return Array.from(this.accounts);
  }

  createAccount(user: RequestUserEntity, data: CreateAccountDto) {
    this.accounts.set(randomUUID(), { name: data.name, userId: user.userId });
  }

  getAccountsForUser(user: RequestUserEntity) {
    return Array.from(this.accounts).filter(
      (account) => account[1].userId === user.userId,
    );
  }
}

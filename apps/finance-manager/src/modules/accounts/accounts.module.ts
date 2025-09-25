import { Module } from '@nestjs/common';
import { InMemoryUsersRepository } from '../users/repositories/in-memory-users.repository';
import { AccountsController } from './accounts.controller';
import { AccountsService } from './accounts.service';

@Module({
  imports: [],
  controllers: [AccountsController],
  providers: [AccountsService, InMemoryUsersRepository],
  exports: [AccountsService],
})
export class AccountsModule {}

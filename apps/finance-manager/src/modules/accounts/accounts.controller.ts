import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AccountsService } from './accounts.service';
import { User } from '../users/decorators/user.decorator';
import { RequestUserEntity } from '../users/entities/user.entity';
import { CreateAccountDto } from './dto/zod-dtos';

@ApiTags('accounts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get()
  @ApiOperation({ summary: 'Get accounts' })
  @ApiResponse({ status: 200, description: 'Return accounts' })
  getAccounts() {
    return this.accountsService.getAccounts();
  }

  @Post()
  @ApiOperation({ summary: 'Creates account' })
  @ApiResponse({ status: 200, description: 'Creates account' })
  createAccount(
    @User() user: RequestUserEntity,
    @Body() createAccountDto: CreateAccountDto,
  ) {
    return this.accountsService.createAccount(user, createAccountDto);
  }

  @Get('my-accounts')
  @ApiOperation({ summary: "Get user's accounts" })
  @ApiResponse({ status: 200, description: "Return user's accounts" })
  getAccountsForUser(@User() user: RequestUserEntity) {
    return this.accountsService.getAccountsForUser(user);
  }
}

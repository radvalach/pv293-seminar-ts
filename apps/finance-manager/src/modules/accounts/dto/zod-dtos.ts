import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

const createAccountSchema = z.object({
  name: z.string(),
});

export class CreateAccountDto extends createZodDto(createAccountSchema) {}

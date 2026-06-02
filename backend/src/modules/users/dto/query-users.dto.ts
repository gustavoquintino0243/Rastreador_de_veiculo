import { IsEnum, IsOptional, IsString } from 'class-validator';
import { UserStatus } from 'src/common/enums/user-status.enum';

export class QueryUsersDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  cpf?: string;

  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}

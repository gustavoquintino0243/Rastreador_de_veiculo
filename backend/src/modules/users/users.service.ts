import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { QueryUsersDto } from './dto/query-users.dto';
import { UpdateMyAccountDto } from './dto/update-my-account.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async findAll(query: QueryUsersDto): Promise<User[]> {
    const qb = this.usersRepository.createQueryBuilder('user');

    if (query.name) {
      qb.andWhere('user.name LIKE :name', { name: `%${query.name}%` });
    }

    if (query.email) {
      qb.andWhere('user.email LIKE :email', { email: `%${query.email}%` });
    }

    if (query.cpf) {
      qb.andWhere('user.cpf LIKE :cpf', { cpf: `%${query.cpf}%` });
    }

    if (query.status) {
      qb.andWhere('user.status = :status', { status: query.status });
    }

    qb.orderBy('user.createdAt', 'DESC');

    return qb.getMany();
  }

  async findById(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }
    return user;
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email })
      .getOne();
  }

  async create(dto: CreateUserDto): Promise<User> {
    await this.validateUniqueness(dto.email, dto.cpf);

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.usersRepository.create({
      ...dto,
      passwordHash,
      status: dto.status,
    });

    delete (user as unknown as { password?: string }).password;

    const created = await this.usersRepository.save(user);
    return this.findById(created.id);
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const currentUser = await this.findById(id);

    if (dto.email && dto.email !== currentUser.email) {
      const emailExists = await this.usersRepository.findOne({ where: { email: dto.email } });
      if (emailExists) {
        throw new BadRequestException('Email já está em uso');
      }
    }

    if (dto.cpf && dto.cpf !== currentUser.cpf) {
      const cpfExists = await this.usersRepository.findOne({ where: { cpf: dto.cpf } });
      if (cpfExists) {
        throw new BadRequestException('CPF já está em uso');
      }
    }

    const updatePayload: Partial<User> = {
      ...dto,
    };

    if (dto.password) {
      updatePayload.passwordHash = await bcrypt.hash(dto.password, 10);
      delete (updatePayload as unknown as { password?: string }).password;
    }

    await this.usersRepository.update(id, updatePayload);
    return this.findById(id);
  }

  async updateSelf(userId: number, dto: UpdateMyAccountDto): Promise<User> {
    const currentUser = await this.findById(userId);

    if (dto.email && dto.email !== currentUser.email) {
      const emailExists = await this.usersRepository.findOne({ where: { email: dto.email } });
      if (emailExists) {
        throw new BadRequestException('Email já está em uso');
      }
    }

    if (dto.cpf && dto.cpf !== currentUser.cpf) {
      const cpfExists = await this.usersRepository.findOne({ where: { cpf: dto.cpf } });
      if (cpfExists) {
        throw new BadRequestException('CPF já está em uso');
      }
    }

    const updatePayload: Partial<User> = {
      ...dto,
    };

    if (dto.password) {
      updatePayload.passwordHash = await bcrypt.hash(dto.password, 10);
      delete (updatePayload as unknown as { password?: string }).password;
    }

    await this.usersRepository.update(userId, updatePayload);
    return this.findById(userId);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findById(id);
    await this.usersRepository.remove(user);
  }

  private async validateUniqueness(email: string, cpf: string): Promise<void> {
    const [emailExists, cpfExists] = await Promise.all([
      this.usersRepository.findOne({ where: { email } }),
      this.usersRepository.findOne({ where: { cpf } }),
    ]);

    if (emailExists) {
      throw new BadRequestException('Email já está em uso');
    }

    if (cpfExists) {
      throw new BadRequestException('CPF já está em uso');
    }
  }
}

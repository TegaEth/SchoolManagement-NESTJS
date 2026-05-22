import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Student } from '../students/student.model';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Student) private studentModel: typeof Student,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.studentModel.findOne({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email already in use');

    const hashed = await bcrypt.hash(dto.password, 10);
    const student = await this.studentModel.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      password: hashed,
    } as any);

    const { password: _, ...result } = student.toJSON() as any;
    return result;
  }

  async login(dto: LoginDto) {
    const student = await this.studentModel.findOne({ where: { email: dto.email } });
    if (!student) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(dto.password, (student as any).password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: student.id, email: student.email };
    return { access_token: this.jwtService.sign(payload) };
  }
}

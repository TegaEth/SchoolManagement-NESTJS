import { JwtService } from '@nestjs/jwt';
import { Student } from '../students/student.model';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private studentModel;
    private jwtService;
    constructor(studentModel: typeof Student, jwtService: JwtService);
    register(dto: RegisterDto): Promise<any>;
    login(dto: LoginDto): Promise<{
        access_token: string;
    }>;
}

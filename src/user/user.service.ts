import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from './user.dto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) {}


    async signIn(
        email: string,
        password: string,
    ){
        const user = await this.findOneByEmail(email);
        if (user?.password !== password) {
            throw new UnauthorizedException();
        }
        const payload = { sub: user.id, email: user.email };
        return {
            access_token: await this.jwtService.signAsync(payload),
        };
    }
        

    async createUser(
        user: CreateUserDto,
    ): Promise<User> {
        try {
            const existingUser = await this.findOneByEmail(user.email);
            if (existingUser) {
                throw new BadRequestException("User already exists");
            }
            const newUser = this.userRepository.create({ name: user.name, email: user.email, password: user.password });
            return this.userRepository.save(user);    
        } catch (error) {
            throw new BadRequestException(error.message);
        }   
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findOneByEmail(email: string){
        return this.userRepository.findOne({ where: { email } });
    }

    async updateUser(id: number, user: User){
        return this.userRepository.update(id, user);
    }

    async deleteUser(id: number): Promise<void> {
        await this.userRepository.delete(id);
    }
}

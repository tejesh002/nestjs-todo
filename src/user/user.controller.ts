import { Body,  Controller, Post, Req, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateUserDto } from './user.dto';

@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

    @Post('create')
    createUser(@Body() body: CreateUserDto){
        console.log(body);
        return this.userService.createUser(body);
    }

    @Post('signin')
    signIn(@Body() user: any){
        return this.userService.signIn(user.email, user.password);
    }

    @Get('me')
    getMe(@Req() req: any){
        return {success: true, message: 'User fetched successfully', data: req.user};
    }
}

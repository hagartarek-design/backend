import { BadRequestException, HttpException, HttpStatus, Inject, Injectable, NotFoundException, UnauthorizedException, applyDecorators } from '@nestjs/common';

import { OAuth2Client, TokenPayload } from 'google-auth-library';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/teacher/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as admin from 'firebase-admin';

// import { AuthGuard } from './auth.guard'; // ✅ Correct filename

import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Student } from 'src/students/entities/student.entity';
@Injectable()
export class AuthService {
  // private readonly client: OAuth2Client;

  // constructor(private configService: ConfigService) {
  //   this.client = new OAuth2Client({
  //     clientId: this.configService.get<string>('GOOGLE_CLIENT_ID'),
  //   });
  // }
  private client = new OAuth2Client;
  private readonly configService: ConfigService
  constructor(
    // ,
    @InjectRepository(User)
  private readonly user:Repository<User>,
 @InjectRepository(Student) private readonly students:Repository<Student>
,@Inject('FIREBASE_ADMIN') private readonly firebaseAdmin: typeof admin

,private jwtService:JwtService
){
// const clientId = this.configService.get<string>('64872570774-tb7fkjbp00lat65nkdnk1o0buqtf4oc3.apps.googleusercontent.com');
//     this.client = new OAuth2Client(clientId);
  }

  // create(createAuthDto: CreateAuthDto) {
  //   return 'This action adds a new auth';
  // }



  // findAll() {
  //   return `This action returns all auth`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} auth`;
  // }

  // update(id: number, updateAuthDto: UpdateAuthDto) {
  //   return `This action updates a #${id} auth`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} auth`;
  // }
  // async login(email: string, password: string) {
  //      const user = await this.user.findOneBy({ email });
  //      if (!user) {
  //        throw new BadRequestException('Invalid credentials');
  //      }
     
  //      const isPasswordValid = await bcrypt.compare(password, user.password);
  //      if (!isPasswordValid) {
  //        throw new BadRequestException('Invalid credentials');
  //      }
     
  //      const token = this.jwtService.sign({ id: user.id, email: user.email,name:user.username });
  //      return { message: 'Login successful', token };
  //    }
  async register(email: string, password: string, phone: string, username: string,fullname:string)
 {
   
    const existingUser = await this.user.findOne({ where: { email } });

    if (existingUser) {
           throw new HttpException('email already exist', HttpStatus.BAD_REQUEST);;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.user.create({ email, password: hashedPassword, phone, username,fullname });

    return this.user.save(user);
}
  async studentregister(email: string, password: string,name:string, phoneNum: string,fullname:string)
 {
   
    const existingUser = await this.students.findOne({ where: { email,role:"student" } });

    if (existingUser) {
           throw new HttpException('email already exist', HttpStatus.BAD_REQUEST);;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const students = this.students.create({ email, password: hashedPassword,name, phoneNum,fullname,provider:"system" });

    return this.students.save(students);
}

// async login(email: string, password: string): Promise<User> {
//   const user = await this.userRepository.findOne({ where: { email } });

//   if (!user || !(await bcrypt.compare(password, user.password))) {
//       throw new UnauthorizedException('Invalid credentials');
//   }

//   return user;
// }
// }
async loginstudent(email:string,password:string){



  const students = await this.students.findOne({ where: { email } });

  if (!students||!students.isActive==true) {
    return  new UnauthorizedException('Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, students.password);
  if (!isPasswordValid) {
    
    return new BadRequestException()
  }

  const token = this.jwtService.sign({ id: students.id, email: students.email }, { expiresIn: '7h' });

  await this.students.update(students.id, { refreshToken: token });
console.log();
if (!students || !(await bcrypt.compare(password, students.password))) {
  return new UnauthorizedException('Invalid credentials');
}
  return { message: 'Login successful', token };


}
async login(email: string, password: string) {


  
  const user = await this.user.findOne({ where: { email } });

  if (!user||!user.isActive==true) {
    return  new UnauthorizedException('Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    
    return new BadRequestException()
  }

  const token = this.jwtService.sign({ id: user.id, email: user.email }, { expiresIn: '7h' });

  await this.user.update(user.id, { refreshToken: token });
console.log();
if (!user || !(await bcrypt.compare(password, user.password))) {
  return new UnauthorizedException('Invalid credentials');
}
  return { message: 'Login successful', token };
}

async logout(userId: number) {
  // console.log(  await this.user.update(userId, { refreshToken: null }));
  await this.user.update(userId, { refreshToken: null })

  return { message: 'Logout successful' };
}


async changePassword(userId: number, oldPassword: string, newPassword: string) {
  const user = await this.user.findOne({ where: { id: userId } });
  if (!user) throw new NotFoundException('User not found');

  const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
  if (!isPasswordValid) {
    throw new BadRequestException('Old password is incorrect');
  }

 
  user.password = await bcrypt.hash(newPassword, 10);
  await this.user.save(user);

  return { message: 'Password updated successfully' };
}










async validateUser(googleId: string): Promise<User | null> {
  return this.user.findOne({ where: { googleId } });
}



























async verifystudentToken(idtoken:string){
  try {
    const decoratedToken=await this.firebaseAdmin.auth().verifyIdToken(idtoken);
    return {email :decoratedToken.email,
      name :decoratedToken,
      picture :decoratedToken.picture
      ,uid:decoratedToken.uid
    }
  } catch (error) {
  //  console.log(error);
    
  }
}

async verifyGoogleToken(idToken: string) {
  try {
    const decodedToken = await this.firebaseAdmin.auth().verifyIdToken(idToken);
    return {
      email: decodedToken.email,
      name: decodedToken.name,
      picture: decodedToken.picture,
      uid: decodedToken.sub,
    };
  } catch (error) {
    console.error(' Google token verification error:', error);
    throw new Error('Invalid Google token');
  }
}

async studentGoogleLogin(idToken:string){
 const { email, name, picture } = await this.verifyGoogleToken(idToken);

  let students = await this.students.findOne({ where: { email } });
  if (!students) {
    // const imagess=students.images
    students = this.students.create({
      name: name,
      email,
      provider: 'google',
     picture:picture,
    });
    
    // students.section = { id: students.id } as any;
    await this.students.save(students,);
  }

  const token = this.jwtService.sign(
    { id: students.id , email:students.email},
    { expiresIn: '1h' },
  );

  const refreshToken = this.jwtService.sign(
    { id: students.id , email:students.email},
    { expiresIn: '7d' },
  );
console.log('token:',token);
console.log('idtoken:',idToken);

  return {
    success: true,
    message: 'Logged in successfully',
    token,
    refreshToken,
  };
}
async googleLogin(idToken: string) {
  const { email, name, picture } = await this.verifyGoogleToken(idToken);

  let user = await this.user.findOne({ where: { email } });

  if (!user) {
    user = this.user.create({
      name: name,
      email,
      provider: 'google',
      image:picture,
    });
    user.section = { id: user.id } as any;
    await this.user.save(user,);
  }

  const token = this.jwtService.sign(
    { id: user.id , email:user.email},
    { expiresIn: '1h' },
  );

  const refreshToken = this.jwtService.sign(
    { id: user.id , email:user.email},
    { expiresIn: '7d' },
  );

  return {
    success: true,
    message: 'Logged in successfully',
    token,
    refreshToken,
  };
}





  async verifyIdTokenstudent(idToken: string): Promise<TokenPayload> {
    const ticket = await this.client.verifyIdToken({
      idToken,
      audience: this.configService.get<string>('60396017051-fmcd4jemom9tckcbfq97b0l1c40ulcfg.apps.googleusercontent.com'),
    });
    
    const payload = ticket.getPayload();
    if (!payload) {
      throw new Error('Invalid token payload');
    }
    
    return payload;
  }
  async verifyIdToken(idToken: string): Promise<TokenPayload> {
    const ticket = await this.client.verifyIdToken({
      idToken,
      audience: this.configService.get<string>('804258373122-j062cocfrfddq103m6ms16mqtmdp1a62.apps.googleusercontent.com'),
    });
    
    const payload = ticket.getPayload();
    if (!payload) {
      throw new Error('Invalid token payload');
    }
    
    return payload;
  }



































  
  async findOrCreateUser(userData: {
    googleId: string;
    email: string;
    name: string;
    picture?: string;
  }): Promise<User> {
    let user = await this.user.findOne({
      where: { googleId: userData.googleId },
    });

    if (!user) {
      user = this.user.create(userData);
      await this.user.save(user);
    }

    return user;
  }

  generateJwt(user: User): string {
    const payload = { sub: user.id, email: user.email };
    return this.jwtService.sign(payload);
  }

}

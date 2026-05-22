import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { APP_GUARD } from '@nestjs/core';
import { ClassesModule } from './classes/classes.module';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { AuthModule } from './auth/auth.module';
import { Class } from './classes/class.model';
import { Student } from './students/student.model';
import { Course } from './courses/course.model';
import { StudentCourse } from './students/student-course.model';
import { JwtAuthGuard } from './auth/jwt-auth.guard';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'sqlite',
      storage: './school.sqlite',
      models: [Class, Student, Course, StudentCourse],
      autoLoadModels: true,
      synchronize: true,
    }),
    AuthModule,
    ClassesModule,
    StudentsModule,
    CoursesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
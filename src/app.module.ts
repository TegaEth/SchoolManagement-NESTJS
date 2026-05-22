import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ClassesModule } from './classes/classes.module';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { Class } from './classes/class.model';
import { Student } from './students/student.model';
import { Course } from './courses/course.model';
import { StudentCourse } from './students/student-course.model';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'sqlite',
      storage: './school.sqlite',
      models: [Class, Student, Course, StudentCourse],
      autoLoadModels: true,
      synchronize: true,
    }),
    ClassesModule,
    StudentsModule,
    CoursesModule,
  ],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Course } from './course.model';
import { StudentCourse } from '../students/student-course.model';
import { Student } from '../students/student.model';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';

@Module({
  imports: [SequelizeModule.forFeature([Course, StudentCourse, Student])],
  controllers: [CoursesController],
  providers: [CoursesService],
})
export class CoursesModule {}

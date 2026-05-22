import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Student } from './student.model';
import { StudentCourse } from './student-course.model';
import { Course } from '../courses/course.model';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';

@Module({
  imports: [SequelizeModule.forFeature([Student, StudentCourse, Course])],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}

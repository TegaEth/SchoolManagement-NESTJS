import {
  Table,
  Column,
  Model,
  ForeignKey,
  DataType,
} from 'sequelize-typescript';
import { Student } from './student.model';
import { Course } from '../courses/course.model';

@Table({ tableName: 'student_courses' })
export class StudentCourse extends Model {
  @ForeignKey(() => Student)
  @Column(DataType.INTEGER)
  declare studentId: number;

  @ForeignKey(() => Course)
  @Column(DataType.INTEGER)
  declare courseId: number;
}

import {
  Table,
  Column,
  Model,
  DataType,
  BelongsToMany,
  PrimaryKey,
  AutoIncrement,
} from 'sequelize-typescript';
import { Student } from '../students/student.model';
import { StudentCourse } from '../students/student-course.model';

@Table({ tableName: 'courses' })
export class Course extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column(DataType.STRING)
  declare description: string;

  @BelongsToMany(() => Student, () => StudentCourse)
  declare students: Student[];
}

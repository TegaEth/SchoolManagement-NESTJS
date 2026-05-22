import {
  Table,
  Column,
  Model,
  DataType,
  BelongsTo,
  BelongsToMany,
  ForeignKey,
  PrimaryKey,
  AutoIncrement,
} from 'sequelize-typescript';
import { Class } from '../classes/class.model';
import { Course } from '../courses/course.model';
import { StudentCourse } from './student-course.model';

@Table({ tableName: 'students' })
export class Student extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare firstName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare lastName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare email: string;

  @ForeignKey(() => Class)
  @Column(DataType.INTEGER)
  declare classId: number;

  @BelongsTo(() => Class)
  declare class: Class;

  @BelongsToMany(() => Course, () => StudentCourse)
  declare courses: Course[];
}

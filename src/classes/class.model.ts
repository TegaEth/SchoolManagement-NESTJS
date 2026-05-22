import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  PrimaryKey,
  AutoIncrement,
} from 'sequelize-typescript';
import { Student } from '../students/student.model';

@Table({ tableName: 'classes' })
export class Class extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column(DataType.STRING)
  declare description: string;

  @HasMany(() => Student)
  declare students: Student[];
}

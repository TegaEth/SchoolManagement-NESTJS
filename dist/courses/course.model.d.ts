import { Model } from 'sequelize-typescript';
import { Student } from '../students/student.model';
export declare class Course extends Model {
    id: number;
    name: string;
    description: string;
    students: Student[];
}

import { Model } from 'sequelize-typescript';
import { Student } from '../students/student.model';
export declare class Class extends Model {
    id: number;
    name: string;
    description: string;
    students: Student[];
}

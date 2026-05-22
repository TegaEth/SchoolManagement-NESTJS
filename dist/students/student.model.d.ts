import { Model } from 'sequelize-typescript';
import { Class } from '../classes/class.model';
import { Course } from '../courses/course.model';
export declare class Student extends Model {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    classId: number;
    class: Class;
    courses: Course[];
}

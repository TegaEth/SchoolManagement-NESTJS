import { Student } from './student.model';
export declare class StudentsService {
    private studentModel;
    constructor(studentModel: typeof Student);
    create(dto: {
        firstName: string;
        lastName: string;
        email: string;
        classId?: number;
    }): Promise<Student>;
    findAll(): Promise<Student[]>;
    findOne(id: number): Promise<any>;
    update(id: number, dto: {
        firstName?: string;
        lastName?: string;
        email?: string;
        classId?: number;
    }): Promise<Student>;
    remove(id: number): Promise<{
        message: string;
    }>;
    addCourses(id: number, courseIds: number[]): Promise<any>;
}

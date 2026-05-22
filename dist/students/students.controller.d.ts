import { StudentsService } from './students.service';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    create(body: {
        firstName: string;
        lastName: string;
        email: string;
        classId?: number;
    }): Promise<import("./student.model").Student>;
    findAll(): Promise<import("./student.model").Student[]>;
    findOne(id: string): Promise<any>;
    update(id: string, body: {
        firstName?: string;
        lastName?: string;
        email?: string;
        classId?: number;
    }): Promise<import("./student.model").Student>;
    remove(id: string): Promise<{
        message: string;
    }>;
    addCourses(id: string, body: {
        courseIds: number[];
    }): Promise<any>;
}

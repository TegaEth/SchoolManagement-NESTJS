import { Course } from './course.model';
export declare class CoursesService {
    private courseModel;
    constructor(courseModel: typeof Course);
    create(dto: {
        name: string;
        description?: string;
    }): Promise<Course>;
    findAll(): Promise<Course[]>;
    findOne(id: number): Promise<any>;
    update(id: number, dto: {
        name?: string;
        description?: string;
    }): Promise<Course>;
    remove(id: number): Promise<{
        message: string;
    }>;
    addStudents(id: number, studentIds: number[]): Promise<any>;
}

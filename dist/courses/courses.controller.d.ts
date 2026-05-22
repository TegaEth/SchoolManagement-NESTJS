import { CoursesService } from './courses.service';
export declare class CoursesController {
    private readonly coursesService;
    constructor(coursesService: CoursesService);
    create(body: {
        name: string;
        description?: string;
    }): Promise<import("./course.model").Course>;
    findAll(): Promise<import("./course.model").Course[]>;
    findOne(id: string): Promise<any>;
    update(id: string, body: {
        name?: string;
        description?: string;
    }): Promise<import("./course.model").Course>;
    remove(id: string): Promise<{
        message: string;
    }>;
    addStudents(id: string, body: {
        studentIds: number[];
    }): Promise<any>;
}

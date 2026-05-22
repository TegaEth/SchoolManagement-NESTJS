import { ClassesService } from './classes.service';
export declare class ClassesController {
    private readonly classesService;
    constructor(classesService: ClassesService);
    create(body: {
        name: string;
        description?: string;
    }): Promise<import("./class.model").Class>;
    findAll(): Promise<import("./class.model").Class[]>;
    findOne(id: string): Promise<any>;
    update(id: string, body: {
        name?: string;
        description?: string;
    }): Promise<import("./class.model").Class>;
    remove(id: string): Promise<{
        message: string;
    }>;
    addStudents(id: string, body: {
        studentIds: number[];
    }): Promise<any>;
}

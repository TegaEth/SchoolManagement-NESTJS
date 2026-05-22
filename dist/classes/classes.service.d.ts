import { Class } from './class.model';
export declare class ClassesService {
    private classModel;
    constructor(classModel: typeof Class);
    create(dto: {
        name: string;
        description?: string;
    }): Promise<Class>;
    findAll(): Promise<Class[]>;
    findOne(id: number): Promise<any>;
    update(id: number, dto: {
        name?: string;
        description?: string;
    }): Promise<Class>;
    remove(id: number): Promise<{
        message: string;
    }>;
    addStudents(id: number, studentIds: number[]): Promise<any>;
}

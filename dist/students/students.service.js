"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const student_model_1 = require("./student.model");
const class_model_1 = require("../classes/class.model");
const course_model_1 = require("../courses/course.model");
const student_course_model_1 = require("./student-course.model");
const STUDENT_ATTRS = ['id', 'firstName', 'lastName', 'email', 'classId', 'createdAt', 'updatedAt'];
let StudentsService = class StudentsService {
    studentModel;
    constructor(studentModel) {
        this.studentModel = studentModel;
    }
    create(dto) {
        return this.studentModel.create(dto);
    }
    findAll() {
        return this.studentModel.findAll({
            attributes: STUDENT_ATTRS,
            include: [
                { model: class_model_1.Class, attributes: ['id', 'name'] },
                { model: course_model_1.Course, attributes: ['id', 'name'] },
            ],
        });
    }
    async findOne(id) {
        const record = await this.studentModel.findByPk(id, {
            attributes: STUDENT_ATTRS,
            include: [
                { model: class_model_1.Class, attributes: ['id', 'name', 'description'] },
                { model: course_model_1.Course, attributes: ['id', 'name', 'description'] },
            ],
        });
        if (!record)
            throw new common_1.NotFoundException(`Student ${id} not found`);
        const plain = record.toJSON();
        return { ...plain, totalCourses: plain.courses?.length ?? 0 };
    }
    async update(id, dto) {
        const record = await this.studentModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Student ${id} not found`);
        return record.update(dto);
    }
    async remove(id) {
        const record = await this.studentModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Student ${id} not found`);
        await student_course_model_1.StudentCourse.destroy({ where: { studentId: id } });
        await record.destroy();
        return { message: 'Student deleted' };
    }
    async addCourses(id, courseIds) {
        const record = await this.studentModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Student ${id} not found`);
        const entries = courseIds.map((courseId) => ({ studentId: id, courseId }));
        await student_course_model_1.StudentCourse.bulkCreate(entries, { ignoreDuplicates: true });
        return this.findOne(id);
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(student_model_1.Student)),
    __metadata("design:paramtypes", [Object])
], StudentsService);
//# sourceMappingURL=students.service.js.map
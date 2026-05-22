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
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const course_model_1 = require("./course.model");
const student_model_1 = require("../students/student.model");
const student_course_model_1 = require("../students/student-course.model");
let CoursesService = class CoursesService {
    courseModel;
    constructor(courseModel) {
        this.courseModel = courseModel;
    }
    create(dto) {
        return this.courseModel.create(dto);
    }
    findAll() {
        return this.courseModel.findAll({
            include: [{ model: student_model_1.Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
        });
    }
    async findOne(id) {
        const record = await this.courseModel.findByPk(id, {
            include: [{ model: student_model_1.Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
        });
        if (!record)
            throw new common_1.NotFoundException(`Course ${id} not found`);
        const plain = record.toJSON();
        return { ...plain, totalStudents: plain.students?.length ?? 0 };
    }
    async update(id, dto) {
        const record = await this.courseModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Course ${id} not found`);
        return record.update(dto);
    }
    async remove(id) {
        const record = await this.courseModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Course ${id} not found`);
        await student_course_model_1.StudentCourse.destroy({ where: { courseId: id } });
        await record.destroy();
        return { message: 'Course deleted' };
    }
    async addStudents(id, studentIds) {
        const record = await this.courseModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Course ${id} not found`);
        const entries = studentIds.map((studentId) => ({ studentId, courseId: id }));
        await student_course_model_1.StudentCourse.bulkCreate(entries, { ignoreDuplicates: true });
        return this.findOne(id);
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(course_model_1.Course)),
    __metadata("design:paramtypes", [Object])
], CoursesService);
//# sourceMappingURL=courses.service.js.map
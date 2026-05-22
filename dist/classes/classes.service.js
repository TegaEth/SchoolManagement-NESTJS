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
exports.ClassesService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const class_model_1 = require("./class.model");
const student_model_1 = require("../students/student.model");
let ClassesService = class ClassesService {
    classModel;
    constructor(classModel) {
        this.classModel = classModel;
    }
    create(dto) {
        return this.classModel.create(dto);
    }
    findAll() {
        return this.classModel.findAll({
            include: [{ model: student_model_1.Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
        });
    }
    async findOne(id) {
        const record = await this.classModel.findByPk(id, {
            include: [{ model: student_model_1.Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
        });
        if (!record)
            throw new common_1.NotFoundException(`Class ${id} not found`);
        const plain = record.toJSON();
        return { ...plain, totalStudents: plain.students?.length ?? 0 };
    }
    async update(id, dto) {
        const record = await this.classModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Class ${id} not found`);
        return record.update(dto);
    }
    async remove(id) {
        const record = await this.classModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Class ${id} not found`);
        await record.destroy();
        return { message: 'Class deleted' };
    }
    async addStudents(id, studentIds) {
        const record = await this.classModel.findByPk(id);
        if (!record)
            throw new common_1.NotFoundException(`Class ${id} not found`);
        await student_model_1.Student.update({ classId: id }, { where: { id: studentIds } });
        return this.findOne(id);
    }
};
exports.ClassesService = ClassesService;
exports.ClassesService = ClassesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(class_model_1.Class)),
    __metadata("design:paramtypes", [Object])
], ClassesService);
//# sourceMappingURL=classes.service.js.map
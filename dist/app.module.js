"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const core_1 = require("@nestjs/core");
const classes_module_1 = require("./classes/classes.module");
const students_module_1 = require("./students/students.module");
const courses_module_1 = require("./courses/courses.module");
const auth_module_1 = require("./auth/auth.module");
const class_model_1 = require("./classes/class.model");
const student_model_1 = require("./students/student.model");
const course_model_1 = require("./courses/course.model");
const student_course_model_1 = require("./students/student-course.model");
const jwt_auth_guard_1 = require("./auth/jwt-auth.guard");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            sequelize_1.SequelizeModule.forRoot({
                dialect: 'sqlite',
                storage: './school.sqlite',
                models: [class_model_1.Class, student_model_1.Student, course_model_1.Course, student_course_model_1.StudentCourse],
                autoLoadModels: true,
                synchronize: true,
            }),
            auth_module_1.AuthModule,
            classes_module_1.ClassesModule,
            students_module_1.StudentsModule,
            courses_module_1.CoursesModule,
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: jwt_auth_guard_1.JwtAuthGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
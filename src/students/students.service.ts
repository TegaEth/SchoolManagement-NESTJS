import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Student } from './student.model';
import { Class } from '../classes/class.model';
import { Course } from '../courses/course.model';
import { StudentCourse } from './student-course.model';

const STUDENT_ATTRS = ['id', 'firstName', 'lastName', 'email', 'classId', 'createdAt', 'updatedAt'];

@Injectable()
export class StudentsService {
  constructor(@InjectModel(Student) private studentModel: typeof Student) {}

  create(dto: { firstName: string; lastName: string; email: string; classId?: number }) {
    return this.studentModel.create(dto as any);
  }

  findAll() {
    return this.studentModel.findAll({
      attributes: STUDENT_ATTRS,
      include: [
        { model: Class, attributes: ['id', 'name'] },
        { model: Course, attributes: ['id', 'name'] },
      ],
    });
  }

  async findOne(id: number) {
    const record = await this.studentModel.findByPk(id, {
      attributes: STUDENT_ATTRS,
      include: [
        { model: Class, attributes: ['id', 'name', 'description'] },
        { model: Course, attributes: ['id', 'name', 'description'] },
      ],
    });
    if (!record) throw new NotFoundException(`Student ${id} not found`);
    const plain = record.toJSON() as any;
    return { ...plain, totalCourses: plain.courses?.length ?? 0 };
  }

  async update(id: number, dto: { firstName?: string; lastName?: string; email?: string; classId?: number }) {
    const record = await this.studentModel.findByPk(id);
    if (!record) throw new NotFoundException(`Student ${id} not found`);
    return record.update(dto);
  }

  async remove(id: number) {
    const record = await this.studentModel.findByPk(id);
    if (!record) throw new NotFoundException(`Student ${id} not found`);
    await StudentCourse.destroy({ where: { studentId: id } });
    await record.destroy();
    return { message: 'Student deleted' };
  }

  async addCourses(id: number, courseIds: number[]) {
    const record = await this.studentModel.findByPk(id);
    if (!record) throw new NotFoundException(`Student ${id} not found`);
    const entries = courseIds.map((courseId) => ({ studentId: id, courseId }));
    await StudentCourse.bulkCreate(entries, { ignoreDuplicates: true });
    return this.findOne(id);
  }
}

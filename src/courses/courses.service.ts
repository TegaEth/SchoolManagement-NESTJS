import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Course } from './course.model';
import { Student } from '../students/student.model';
import { StudentCourse } from '../students/student-course.model';

@Injectable()
export class CoursesService {
  constructor(@InjectModel(Course) private courseModel: typeof Course) {}

  create(dto: { name: string; description?: string }) {
    return this.courseModel.create(dto as any);
  }

  findAll() {
    return this.courseModel.findAll({
      include: [{ model: Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });
  }

  async findOne(id: number) {
    const record = await this.courseModel.findByPk(id, {
      include: [{ model: Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });
    if (!record) throw new NotFoundException(`Course ${id} not found`);
    const plain = record.toJSON() as any;
    return { ...plain, totalStudents: plain.students?.length ?? 0 };
  }

  async update(id: number, dto: { name?: string; description?: string }) {
    const record = await this.courseModel.findByPk(id);
    if (!record) throw new NotFoundException(`Course ${id} not found`);
    return record.update(dto);
  }

  async remove(id: number) {
    const record = await this.courseModel.findByPk(id);
    if (!record) throw new NotFoundException(`Course ${id} not found`);
    await StudentCourse.destroy({ where: { courseId: id } });
    await record.destroy();
    return { message: 'Course deleted' };
  }

  async addStudents(id: number, studentIds: number[]) {
    const record = await this.courseModel.findByPk(id);
    if (!record) throw new NotFoundException(`Course ${id} not found`);
    const entries = studentIds.map((studentId) => ({ studentId, courseId: id }));
    await StudentCourse.bulkCreate(entries, { ignoreDuplicates: true });
    return this.findOne(id);
  }
}

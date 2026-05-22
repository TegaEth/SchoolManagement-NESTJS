import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Class } from './class.model';
import { Student } from '../students/student.model';

@Injectable()
export class ClassesService {
  constructor(@InjectModel(Class) private classModel: typeof Class) {}

  create(dto: { name: string; description?: string }) {
    return this.classModel.create(dto as any);
  }

  findAll() {
    return this.classModel.findAll({
      include: [{ model: Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });
  }

  async findOne(id: number) {
    const record = await this.classModel.findByPk(id, {
      include: [{ model: Student, attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });
    if (!record) throw new NotFoundException(`Class ${id} not found`);
    const plain = record.toJSON() as any;
    return { ...plain, totalStudents: plain.students?.length ?? 0 };
  }

  async update(id: number, dto: { name?: string; description?: string }) {
    const record = await this.classModel.findByPk(id);
    if (!record) throw new NotFoundException(`Class ${id} not found`);
    return record.update(dto);
  }

  async remove(id: number) {
    const record = await this.classModel.findByPk(id);
    if (!record) throw new NotFoundException(`Class ${id} not found`);
    await record.destroy();
    return { message: 'Class deleted' };
  }

  async addStudents(id: number, studentIds: number[]) {
    const record = await this.classModel.findByPk(id);
    if (!record) throw new NotFoundException(`Class ${id} not found`);
    await Student.update({ classId: id }, { where: { id: studentIds } });
    return this.findOne(id);
  }
}

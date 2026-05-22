import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Class } from './class.model';
import { Student } from '../students/student.model';
import { ClassesService } from './classes.service';
import { ClassesController } from './classes.controller';

@Module({
  imports: [SequelizeModule.forFeature([Class, Student])],
  controllers: [ClassesController],
  providers: [ClassesService],
})
export class ClassesModule {}

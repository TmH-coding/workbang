import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Worker, WorkerStatus } from './entities/worker.entity';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { UpdateWorkerDto } from './dto/update-worker.dto';
import { QueryWorkerDto } from './dto/query-worker.dto';
import { PaginatedResult } from '../common/dto/pagination.dto';

@Injectable()
export class WorkerService {
  constructor(
    @InjectRepository(Worker)
    private readonly workerRepo: Repository<Worker>,
  ) {}

  /** 完善工人档案 */
  async create(userId: string, dto: CreateWorkerDto): Promise<Worker> {
    const worker = await this.workerRepo.findOne({ where: { id: userId } });
    if (!worker) {
      throw new NotFoundException('工人记录不存在');
    }
    if (worker.name) {
      throw new ConflictException('该工人已完善档案，请使用更新接口');
    }

    Object.assign(worker, dto);
    return this.workerRepo.save(worker);
  }

  /** 获取工人详情（含关联） */
  async findOne(id: string): Promise<Worker> {
    const worker = await this.workerRepo.findOne({
      where: { id },
      relations: ['matches', 'messages'],
    });
    if (!worker) {
      throw new NotFoundException('工人不存在');
    }
    return worker;
  }

  /** 更新工人信息 */
  async update(id: string, dto: UpdateWorkerDto): Promise<Worker> {
    const worker = await this.workerRepo.findOne({ where: { id } });
    if (!worker) {
      throw new NotFoundException('工人不存在');
    }
    Object.assign(worker, dto);
    return this.workerRepo.save(worker);
  }

  /** 分页查询工人列表（经纪人使用） */
  async findAll(query: QueryWorkerDto): Promise<PaginatedResult<Worker>> {
    const { page, pageSize, status, skill, location, keyword } = query;

    const qb = this.workerRepo.createQueryBuilder('worker');

    if (status) {
      qb.andWhere('worker.status = :status', { status });
    }

    if (skill) {
      // skills 存储为 simple-array（逗号分隔），使用 LIKE 模糊匹配
      qb.andWhere('worker.skills LIKE :skill', { skill: `%${skill}%` });
    }

    if (location) {
      qb.andWhere('worker.expectedLocation LIKE :location', {
        location: `%${location}%`,
      });
    }

    if (keyword) {
      qb.andWhere('worker.name LIKE :keyword', {
        keyword: `%${keyword}%`,
      });
    }

    qb.orderBy('worker.createdAt', 'DESC');
    qb.skip((page - 1) * pageSize).take(pageSize);

    const [items, total] = await qb.getManyAndCount();
    return new PaginatedResult(items, total, page, pageSize);
  }

  /** 变更工人状态 */
  async updateStatus(id: string, status: WorkerStatus): Promise<Worker> {
    const worker = await this.workerRepo.findOne({ where: { id } });
    if (!worker) {
      throw new NotFoundException('工人不存在');
    }
    worker.status = status;
    return this.workerRepo.save(worker);
  }

  /** 获取信用分详情 */
  async getCreditDetail(
    id: string,
  ): Promise<{ creditScore: number; level: string; details: string[] }> {
    const worker = await this.workerRepo.findOne({ where: { id } });
    if (!worker) {
      throw new NotFoundException('工人不存在');
    }

    // 信用等级判定
    let level: string;
    if (worker.creditScore >= 90) {
      level = '优秀';
    } else if (worker.creditScore >= 70) {
      level = '良好';
    } else if (worker.creditScore >= 50) {
      level = '一般';
    } else {
      level = '较差';
    }

    // TODO: 接入真实信用评分明细，以下为示例
    const details: string[] = [];
    if (worker.name) details.push('已完善个人信息 (+5)');
    if (worker.workHistory?.length) details.push('已填写工作经历 (+5)');
    if (worker.creditScore < 60) details.push('存在违约记录 (-20)');

    return {
      creditScore: worker.creditScore,
      level,
      details,
    };
  }
}

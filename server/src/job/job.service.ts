import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job, JobStatus } from './entities/job.entity';
import { Worker } from '../worker/entities/worker.entity';
import { CreateJobDto } from './dto/create-job.dto';
import { QueryJobDto } from './dto/query-job.dto';
import { PaginatedResult } from '../common/dto/pagination.dto';
import { PartialType } from '@nestjs/swagger';

export class UpdateJobDto extends PartialType(CreateJobDto) {}

@Injectable()
export class JobService {
  constructor(
    @InjectRepository(Job)
    private readonly jobRepo: Repository<Job>,
    @InjectRepository(Worker)
    private readonly workerRepo: Repository<Worker>,
  ) {}

  /** 创建岗位 */
  async create(agentId: string, dto: CreateJobDto): Promise<Job> {
    const job = this.jobRepo.create({ ...dto, agentId });
    return this.jobRepo.save(job);
  }

  /** 获取岗位详情（含企业信息） */
  async findOne(id: string): Promise<Job> {
    const job = await this.jobRepo.findOne({
      where: { id },
      relations: ['company'],
    });
    if (!job) {
      throw new NotFoundException('岗位不存在');
    }
    return job;
  }

  /** 更新岗位 */
  async update(id: string, dto: UpdateJobDto): Promise<Job> {
    const job = await this.findOne(id);
    Object.assign(job, dto);
    return this.jobRepo.save(job);
  }

  /** 分页查询岗位列表 */
  async findAll(query: QueryJobDto): Promise<PaginatedResult<Job>> {
    const {
      page = 1,
      pageSize = 20,
      jobType,
      status,
      salaryMin,
      salaryMax,
      location,
      agentId,
      keyword,
    } = query;

    const qb = this.jobRepo
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.company', 'company');

    if (jobType) {
      qb.andWhere('job.jobType = :jobType', { jobType });
    }

    if (status) {
      qb.andWhere('job.status = :status', { status });
    }

    if (salaryMin !== undefined) {
      qb.andWhere('job.salaryMax >= :salaryMin', { salaryMin });
    }

    if (salaryMax !== undefined) {
      qb.andWhere('job.salaryMin <= :salaryMax', { salaryMax });
    }

    if (location) {
      qb.andWhere('job.workAddress LIKE :location', {
        location: `%${location}%`,
      });
    }

    if (agentId) {
      qb.andWhere('job.agentId = :agentId', { agentId });
    }

    if (keyword) {
      qb.andWhere('job.title LIKE :keyword', { keyword: `%${keyword}%` });
    }

    qb.orderBy('job.createdAt', 'DESC');
    qb.skip((page - 1) * pageSize).take(pageSize);

    const [items, total] = await qb.getManyAndCount();

    return new PaginatedResult(items, total, page, pageSize);
  }

  /** 更新岗位状态 */
  async updateStatus(id: string, status: JobStatus): Promise<Job> {
    const job = await this.findOne(id);
    job.status = status;
    return this.jobRepo.save(job);
  }

  /** 为工人推荐岗位（MVP：按工种匹配技能） */
  async recommend(workerId: string): Promise<Job[]> {
    const worker = await this.workerRepo.findOne({
      where: { id: workerId },
    });
    if (!worker) {
      throw new NotFoundException('工人不存在');
    }

    const qb = this.jobRepo
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.company', 'company')
      .where('job.status = :status', { status: JobStatus.OPEN });

    // 按工人技能匹配工种
    if (worker.skills && worker.skills.length > 0) {
      qb.andWhere('job.jobType IN (:...skills)', { skills: worker.skills });
    }

    // 按期望工作地点筛选
    if (worker.expectedLocation) {
      qb.andWhere('job.workAddress LIKE :location', {
        location: `%${worker.expectedLocation}%`,
      });
    }

    qb.orderBy('job.createdAt', 'DESC');
    qb.take(20);

    return qb.getMany();
  }
}

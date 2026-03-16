import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import {
  Match,
  MatchStatus,
  MATCH_STATUS_TRANSITIONS,
} from './entities/match.entity';
import { Job } from '../job/entities/job.entity';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchStatusDto } from './dto/update-match-status.dto';
import { QueryMatchDto } from './dto/query-match.dto';
import { PaginatedResult } from '../common/dto/pagination.dto';

@Injectable()
export class MatchService {
  constructor(
    @InjectRepository(Match)
    private matchRepo: Repository<Match>,
    @InjectRepository(Job)
    private jobRepo: Repository<Job>,
  ) {}

  /** Worker applies to a job */
  async create(workerId: string, dto: CreateMatchDto): Promise<Match> {
    const job = await this.jobRepo.findOne({ where: { id: dto.jobId } });
    if (!job) {
      throw new NotFoundException('岗位不存在');
    }

    const match = this.matchRepo.create({
      workerId,
      jobId: dto.jobId,
      agentId: job.agentId,
      status: MatchStatus.APPLIED,
    });

    return this.matchRepo.save(match);
  }

  /** Get match detail with relations */
  async findOne(id: string): Promise<Match> {
    const match = await this.matchRepo.findOne({
      where: { id },
      relations: ['worker', 'job', 'job.company'],
    });
    if (!match) {
      throw new NotFoundException('匹配记录不存在');
    }
    return match;
  }

  /** Paginated list with filters */
  async findAll(query: QueryMatchDto): Promise<PaginatedResult<Match>> {
    const { page, pageSize, workerId, agentId, jobId, status } = query;

    const qb = this.matchRepo
      .createQueryBuilder('match')
      .leftJoinAndSelect('match.worker', 'worker')
      .leftJoinAndSelect('match.job', 'job')
      .leftJoinAndSelect('job.company', 'company');

    if (workerId) {
      qb.andWhere('match.workerId = :workerId', { workerId });
    }
    if (agentId) {
      qb.andWhere('match.agentId = :agentId', { agentId });
    }
    if (jobId) {
      qb.andWhere('match.jobId = :jobId', { jobId });
    }
    if (status) {
      qb.andWhere('match.status = :status', { status });
    }

    qb.orderBy('match.createdAt', 'DESC');
    qb.skip((page - 1) * pageSize).take(pageSize);

    const [items, total] = await qb.getManyAndCount();
    return new PaginatedResult(items, total, page, pageSize);
  }

  /** Update match status with state-machine validation */
  async updateStatus(
    id: string,
    dto: UpdateMatchStatusDto,
  ): Promise<Match> {
    const match = await this.matchRepo.findOne({ where: { id } });
    if (!match) {
      throw new NotFoundException('匹配记录不存在');
    }

    const allowedStatuses = MATCH_STATUS_TRANSITIONS[match.status];
    if (!allowedStatuses.includes(dto.status)) {
      throw new BadRequestException(
        `状态不允许从 ${match.status} 转为 ${dto.status}`,
      );
    }

    match.status = dto.status;

    if (dto.remark !== undefined) {
      match.remark = dto.remark;
    }

    if (dto.status === MatchStatus.ONBOARDED) {
      match.onboardDate = new Date();
    }

    return this.matchRepo.save(match);
  }

  /** Get actionable matches for an agent (todos) */
  async getTodos(agentId: string): Promise<Match[]> {
    return this.matchRepo.find({
      where: {
        agentId,
        status: In([
          MatchStatus.APPLIED,
          MatchStatus.REVIEWING,
          MatchStatus.MATCHED,
          MatchStatus.INTERVIEW,
          MatchStatus.ONBOARDED,
          MatchStatus.STABLE,
        ]),
      },
      relations: ['worker', 'job'],
      order: { createdAt: 'DESC' },
    });
  }

  /** Count matches by status for an agent */
  async getStats(
    agentId: string,
  ): Promise<{ status: MatchStatus; count: number }[]> {
    const results = await this.matchRepo
      .createQueryBuilder('match')
      .select('match.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .where('match.agentId = :agentId', { agentId })
      .groupBy('match.status')
      .getRawMany();

    return results.map((r) => ({
      status: r.status as MatchStatus,
      count: parseInt(r.count, 10),
    }));
  }
}

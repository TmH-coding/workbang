import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Agent } from './entities/agent.entity';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Match, MatchStatus } from '../match/entities/match.entity';
import { Commission, CommissionStatus } from '../commission/entities/commission.entity';

@Injectable()
export class AgentService {
  constructor(
    @InjectRepository(Agent)
    private agentRepo: Repository<Agent>,
    @InjectRepository(Match)
    private matchRepo: Repository<Match>,
    @InjectRepository(Commission)
    private commissionRepo: Repository<Commission>,
  ) {}

  /** Get agent detail */
  async findOne(id: string): Promise<Agent> {
    const agent = await this.agentRepo.findOne({ where: { id } });
    if (!agent) {
      throw new NotFoundException('经纪人不存在');
    }
    return agent;
  }

  /** Update agent profile */
  async update(id: string, dto: UpdateAgentDto): Promise<Agent> {
    const agent = await this.findOne(id);
    Object.assign(agent, dto);
    return this.agentRepo.save(agent);
  }

  /** List agents (admin) */
  async findAll(query: PaginationDto): Promise<PaginatedResult<Agent>> {
    const { page, pageSize } = query;
    const [items, total] = await this.agentRepo.findAndCount({
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return new PaginatedResult(items, total, page, pageSize);
  }

  /** Dashboard data for an agent */
  async getDashboard(id: string) {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // todoPending: matches in pending-action statuses assigned to this agent
    const todoPending = await this.matchRepo.count({
      where: [
        { agentId: id, status: MatchStatus.APPLIED },
        { agentId: id, status: MatchStatus.REVIEWING },
        { agentId: id, status: MatchStatus.MATCHED },
        { agentId: id, status: MatchStatus.INTERVIEW },
      ],
    });

    // todayOnboard: matches that onboarded today
    const todayOnboard = await this.matchRepo.count({
      where: {
        agentId: id,
        status: MatchStatus.ONBOARDED,
        onboardDate: Between(todayStart, todayEnd),
      },
    });

    // monthCommission: sum of commissions this month (confirmed + settled)
    const monthResult = await this.commissionRepo
      .createQueryBuilder('commission')
      .select('SUM(commission.amount)', 'total')
      .where('commission.agentId = :id', { id })
      .andWhere('commission.createdAt BETWEEN :start AND :end', {
        start: monthStart,
        end: monthEnd,
      })
      .andWhere('commission.status IN (:...statuses)', {
        statuses: [CommissionStatus.CONFIRMED, CommissionStatus.SETTLED],
      })
      .getRawOne();

    const monthCommission = Number(monthResult?.total || 0);

    // workerCount: distinct workers in active matches for this agent
    const workerCountResult = await this.matchRepo
      .createQueryBuilder('match')
      .select('COUNT(DISTINCT match.workerId)', 'count')
      .where('match.agentId = :id', { id })
      .andWhere('match.status NOT IN (:...statuses)', {
        statuses: [
          MatchStatus.REJECTED,
          MatchStatus.FAILED,
          MatchStatus.LOST,
          MatchStatus.CANCELLED,
        ],
      })
      .getRawOne();

    const workerCount = Number(workerCountResult?.count || 0);

    return {
      todoPending,
      todayOnboard,
      monthCommission,
      workerCount,
    };
  }
}

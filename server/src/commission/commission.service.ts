import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import {
  Commission,
  CommissionStatus,
  CommissionRuleType,
} from './entities/commission.entity';
import { Match } from '../match/entities/match.entity';
import { QueryCommissionDto } from './dto/query-commission.dto';
import { PaginatedResult } from '../common/dto/pagination.dto';

@Injectable()
export class CommissionService {
  constructor(
    @InjectRepository(Commission)
    private commissionRepo: Repository<Commission>,
    @InjectRepository(Match)
    private matchRepo: Repository<Match>,
  ) {}

  /** Auto-create commission record from a match */
  async createFromMatch(
    matchId: string,
    agentId: string,
    amount: number,
    ruleType: CommissionRuleType,
    stepIndex?: number,
  ): Promise<Commission> {
    const match = await this.matchRepo.findOne({ where: { id: matchId } });
    if (!match) {
      throw new NotFoundException('匹配记录不存在');
    }

    const commission = this.commissionRepo.create({
      matchId,
      agentId,
      amount,
      ruleType,
      stepIndex: stepIndex ?? undefined,
      status: CommissionStatus.PENDING,
    });

    return this.commissionRepo.save(commission);
  }

  /** Paginated list with match relation (match includes worker and job) */
  async findAll(
    query: QueryCommissionDto,
  ): Promise<PaginatedResult<Commission>> {
    const { page, pageSize, agentId, status, ruleType } = query;

    const qb = this.commissionRepo
      .createQueryBuilder('commission')
      .leftJoinAndSelect('commission.match', 'match')
      .leftJoinAndSelect('match.worker', 'worker')
      .leftJoinAndSelect('match.job', 'job')
      .orderBy('commission.createdAt', 'DESC');

    if (agentId) {
      qb.andWhere('commission.agentId = :agentId', { agentId });
    }
    if (status) {
      qb.andWhere('commission.status = :status', { status });
    }
    if (ruleType) {
      qb.andWhere('commission.ruleType = :ruleType', { ruleType });
    }

    qb.skip((page - 1) * pageSize).take(pageSize);

    const [items, total] = await qb.getManyAndCount();
    return new PaginatedResult(items, total, page, pageSize);
  }

  /** Detail with relations */
  async findOne(id: string): Promise<Commission> {
    const commission = await this.commissionRepo.findOne({
      where: { id },
      relations: ['match', 'match.worker', 'match.job', 'agent'],
    });
    if (!commission) {
      throw new NotFoundException('佣金记录不存在');
    }
    return commission;
  }

  /** Change status from PENDING to CONFIRMED */
  async confirm(id: string): Promise<Commission> {
    const commission = await this.findOne(id);
    if (commission.status !== CommissionStatus.PENDING) {
      throw new BadRequestException('只有待确认状态的佣金才能确认');
    }
    commission.status = CommissionStatus.CONFIRMED;
    return this.commissionRepo.save(commission);
  }

  /** Change status from CONFIRMED to SETTLED, set settleDate */
  async settle(id: string): Promise<Commission> {
    const commission = await this.findOne(id);
    if (commission.status !== CommissionStatus.CONFIRMED) {
      throw new BadRequestException('只有已确认状态的佣金才能结算');
    }
    commission.status = CommissionStatus.SETTLED;
    commission.settleDate = new Date();
    return this.commissionRepo.save(commission);
  }

  /** Cancel commission */
  async cancel(id: string): Promise<Commission> {
    const commission = await this.findOne(id);
    if (commission.status === CommissionStatus.SETTLED) {
      throw new BadRequestException('已结算的佣金不能取消');
    }
    if (commission.status === CommissionStatus.CANCELLED) {
      throw new BadRequestException('佣金已取消');
    }
    commission.status = CommissionStatus.CANCELLED;
    return this.commissionRepo.save(commission);
  }

  /** Get commission statistics for an agent */
  async getStats(agentId: string) {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // This week: Monday to Sunday
    const dayOfWeek = now.getDay();
    const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - diffToMonday);
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    // This month totals by status
    const monthCommissions = await this.commissionRepo.find({
      where: {
        agentId,
        createdAt: Between(monthStart, monthEnd),
      },
    });

    const thisMonth = {
      total: 0,
      confirmed: 0,
      pending: 0,
      settling: 0,
    };

    for (const c of monthCommissions) {
      const amount = Number(c.amount);
      thisMonth.total += amount;
      if (c.status === CommissionStatus.CONFIRMED) {
        thisMonth.confirmed += amount;
      } else if (c.status === CommissionStatus.PENDING) {
        thisMonth.pending += amount;
      } else if (c.status === CommissionStatus.SETTLED) {
        thisMonth.settling += amount;
      }
    }

    // Cumulative total (all confirmed + settled)
    const cumulativeResult = await this.commissionRepo
      .createQueryBuilder('commission')
      .select('SUM(commission.amount)', 'total')
      .where('commission.agentId = :agentId', { agentId })
      .andWhere('commission.status IN (:...statuses)', {
        statuses: [CommissionStatus.CONFIRMED, CommissionStatus.SETTLED],
      })
      .getRawOne();

    const cumulative = Number(cumulativeResult?.total || 0);

    // This week entries
    const thisWeekEntries = await this.commissionRepo.find({
      where: {
        agentId,
        createdAt: Between(weekStart, weekEnd),
      },
      relations: ['match', 'match.worker', 'match.job'],
      order: { createdAt: 'DESC' },
    });

    // Cancelled count
    const cancelledCount = await this.commissionRepo.count({
      where: {
        agentId,
        status: CommissionStatus.CANCELLED,
      },
    });

    return {
      thisMonth,
      cumulative,
      thisWeekEntries,
      cancelledCount,
    };
  }
}

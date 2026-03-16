import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Worker } from '../../worker/entities/worker.entity';
import { Job } from '../../job/entities/job.entity';
import { Agent } from '../../agent/entities/agent.entity';
import { Commission } from '../../commission/entities/commission.entity';

export enum MatchStatus {
  APPLIED = 'applied',
  REVIEWING = 'reviewing',
  MATCHED = 'matched',
  INTERVIEW = 'interview',
  ONBOARDED = 'onboarded',
  STABLE = 'stable',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  FAILED = 'failed',
  LOST = 'lost',
  CANCELLED = 'cancelled',
}

// Valid state transitions
export const MATCH_STATUS_TRANSITIONS: Record<MatchStatus, MatchStatus[]> = {
  [MatchStatus.APPLIED]: [MatchStatus.REVIEWING, MatchStatus.CANCELLED],
  [MatchStatus.REVIEWING]: [MatchStatus.MATCHED, MatchStatus.REJECTED],
  [MatchStatus.MATCHED]: [MatchStatus.INTERVIEW, MatchStatus.CANCELLED],
  [MatchStatus.INTERVIEW]: [MatchStatus.ONBOARDED, MatchStatus.FAILED],
  [MatchStatus.ONBOARDED]: [MatchStatus.STABLE, MatchStatus.LOST],
  [MatchStatus.STABLE]: [MatchStatus.COMPLETED, MatchStatus.LOST],
  [MatchStatus.COMPLETED]: [],
  [MatchStatus.REJECTED]: [],
  [MatchStatus.FAILED]: [],
  [MatchStatus.LOST]: [],
  [MatchStatus.CANCELLED]: [],
};

@Entity('matches')
export class Match {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ comment: '工人ID' })
  workerId: string;

  @ManyToOne(() => Worker, (worker) => worker.matches)
  @JoinColumn({ name: 'workerId' })
  worker: Worker;

  @Column({ comment: '岗位ID' })
  jobId: string;

  @ManyToOne(() => Job, (job) => job.matches)
  @JoinColumn({ name: 'jobId' })
  job: Job;

  @Column({ comment: '经纪人ID' })
  agentId: string;

  @ManyToOne(() => Agent, (agent) => agent.matches)
  @JoinColumn({ name: 'agentId' })
  agent: Agent;

  @Column({
    type: 'enum',
    enum: MatchStatus,
    default: MatchStatus.APPLIED,
    comment: '状态',
  })
  status: MatchStatus;

  @Column({ type: 'int', nullable: true, comment: '匹配度(0-100)' })
  matchScore: number;

  @Column({ type: 'date', nullable: true, comment: '入职日期' })
  onboardDate: Date;

  @Column({ type: 'int', default: 0, comment: '已稳定天数' })
  stableDays: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: '佣金金额',
  })
  commissionAmount: number;

  @Column({ type: 'text', nullable: true, comment: '备注' })
  remark: string;

  @OneToMany(() => Commission, (commission) => commission.match)
  commissions: Commission[];

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

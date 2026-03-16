import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Match } from '../../match/entities/match.entity';
import { Agent } from '../../agent/entities/agent.entity';

export enum CommissionStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  SETTLED = 'settled',
  CANCELLED = 'cancelled',
}

export enum CommissionRuleType {
  ONE_TIME = 'one_time',
  STEPPED = 'stepped',
  MONTHLY = 'monthly',
  HOURLY_DIFF = 'hourly_diff',
}

@Entity('commissions')
export class Commission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ comment: '匹配订单ID' })
  matchId: string;

  @ManyToOne(() => Match, (match) => match.commissions)
  @JoinColumn({ name: 'matchId' })
  match: Match;

  @Column({ comment: '经纪人ID' })
  agentId: string;

  @ManyToOne(() => Agent, (agent) => agent.commissions)
  @JoinColumn({ name: 'agentId' })
  agent: Agent;

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '金额' })
  amount: number;

  @Column({
    type: 'enum',
    enum: CommissionRuleType,
    default: CommissionRuleType.ONE_TIME,
    comment: '计算规则',
  })
  ruleType: CommissionRuleType;

  @Column({
    type: 'enum',
    enum: CommissionStatus,
    default: CommissionStatus.PENDING,
    comment: '状态',
  })
  status: CommissionStatus;

  @Column({ type: 'int', nullable: true, comment: '阶梯步骤序号(1/2/3)' })
  stepIndex: number;

  @Column({ type: 'date', nullable: true, comment: '结算日期' })
  settleDate: Date;

  @Column({ type: 'text', nullable: true, comment: '备注' })
  remark: string;

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

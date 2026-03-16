import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Match } from '../../match/entities/match.entity';
import { Commission } from '../../commission/entities/commission.entity';
import { Message } from '../../message/entities/message.entity';

export enum AgentLevel {
  NORMAL = 'normal',
  SILVER = 'silver',
  GOLD = 'gold',
}

@Entity('agents')
export class Agent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 20, unique: true, comment: '手机号' })
  phone: string;

  @Column({ length: 50, comment: '姓名' })
  name: string;

  @Column({ length: 255, nullable: true, comment: '头像' })
  avatar: string;

  @Column({ length: 100, nullable: true, comment: '负责区域' })
  region: string;

  @Column({
    type: 'enum',
    enum: AgentLevel,
    default: AgentLevel.NORMAL,
    comment: '等级',
  })
  level: AgentLevel;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0, comment: '累计佣金' })
  totalCommission: number;

  @Column({ type: 'int', default: 0, comment: '管理工人数' })
  workerCount: number;

  @Column({ length: 100, nullable: true, comment: '微信openid' })
  wxOpenid: string;

  @OneToMany(() => Match, (match) => match.agent)
  matches: Match[];

  @OneToMany(() => Commission, (commission) => commission.agent)
  commissions: Commission[];

  @OneToMany(() => Message, (message) => message.agent)
  messages: Message[];

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

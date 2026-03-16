import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Job } from '../../job/entities/job.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100, comment: '企业名称' })
  name: string;

  @Column({ length: 50, nullable: true, comment: '行业' })
  industry: string;

  @Column({ length: 50, comment: '联系人姓名' })
  contactName: string;

  @Column({ length: 20, comment: '联系人电话' })
  contactPhone: string;

  @Column({ length: 255, nullable: true, comment: '企业地址' })
  address: string;

  @Column({ type: 'json', nullable: true, comment: '佣金规则' })
  commissionRule: {
    type: string;
    amount?: number;
    steps?: { days: number; amount: number }[];
  };

  @Column({ type: 'decimal', precision: 2, scale: 1, default: 0, comment: '评分' })
  rating: number;

  @Column({ length: 255, nullable: true, comment: '企业logo' })
  logo: string;

  @Column({ length: 50, nullable: true, comment: '企业规模' })
  scale: string;

  @OneToMany(() => Job, (job) => job.company)
  jobs: Job[];

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

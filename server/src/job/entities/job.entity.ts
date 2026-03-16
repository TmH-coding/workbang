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
import { Company } from '../../company/entities/company.entity';
import { Match } from '../../match/entities/match.entity';

export enum JobStatus {
  OPEN = 'open',
  FULL = 'full',
  CLOSED = 'closed',
}

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100, comment: '岗位名称' })
  title: string;

  @Column({ comment: '企业ID' })
  companyId: string;

  @ManyToOne(() => Company, (company) => company.jobs)
  @JoinColumn({ name: 'companyId' })
  company: Company;

  @Column({ comment: '发布经纪人ID' })
  agentId: string;

  @Column({ length: 50, comment: '工种' })
  jobType: string;

  @Column({ type: 'int', comment: '最低薪资' })
  salaryMin: number;

  @Column({ type: 'int', comment: '最高薪资' })
  salaryMax: number;

  @Column({ type: 'int', comment: '招聘人数' })
  headcount: number;

  @Column({ type: 'int', default: 0, comment: '已入职人数' })
  filledCount: number;

  @Column({ type: 'json', nullable: true, comment: '要求' })
  requirements: {
    ageMin?: number;
    ageMax?: number;
    gender?: string;
    education?: string;
    experience?: string;
  };

  @Column({ type: 'simple-array', nullable: true, comment: '福利标签' })
  benefits: string[];

  @Column({ type: 'text', nullable: true, comment: '岗位描述' })
  description: string;

  @Column({ length: 255, nullable: true, comment: '工作地址' })
  workAddress: string;

  @Column({ type: 'json', nullable: true, comment: '工作环境照片' })
  photos: string[];

  @Column({
    type: 'enum',
    enum: JobStatus,
    default: JobStatus.OPEN,
    comment: '状态',
  })
  status: JobStatus;

  @OneToMany(() => Match, (match) => match.job)
  matches: Match[];

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

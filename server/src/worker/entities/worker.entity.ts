import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Match } from '../../match/entities/match.entity';
import { Message } from '../../message/entities/message.entity';

export enum WorkerStatus {
  FREE = 'free',
  WORKING = 'working',
  BLACKLISTED = 'blacklisted',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum Education {
  PRIMARY = 'primary',
  JUNIOR_HIGH = 'junior_high',
  HIGH = 'high',
  COLLEGE = 'college',
  BACHELOR = 'bachelor',
}

@Entity('workers')
export class Worker {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 20, unique: true, comment: '手机号' })
  phone: string;

  @Column({ length: 50, nullable: true, comment: '姓名' })
  name: string;

  @Column({ type: 'enum', enum: Gender, nullable: true, comment: '性别' })
  gender: Gender;

  @Column({ type: 'int', nullable: true, comment: '年龄' })
  age: number;

  @Column({ type: 'enum', enum: Education, nullable: true, comment: '学历' })
  education: Education;

  @Column({ length: 255, nullable: true, comment: '身份证号(加密)' })
  idCard: string;

  @Column({ type: 'simple-array', nullable: true, comment: '技能标签' })
  skills: string[];

  @Column({ type: 'json', nullable: true, comment: '工作经历' })
  workHistory: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    duration: string;
  }[];

  @Column({ type: 'int', nullable: true, comment: '期望最低薪资' })
  expectedSalaryMin: number;

  @Column({ type: 'int', nullable: true, comment: '期望最高薪资' })
  expectedSalaryMax: number;

  @Column({ length: 100, nullable: true, comment: '期望工作地' })
  expectedLocation: string;

  @Column({ length: 50, nullable: true, comment: '可到岗时间' })
  availableDate: string;

  @Column({ type: 'int', default: 60, comment: '信用分' })
  creditScore: number;

  @Column({
    type: 'enum',
    enum: WorkerStatus,
    default: WorkerStatus.FREE,
    comment: '状态',
  })
  status: WorkerStatus;

  @Column({ length: 255, nullable: true, comment: '头像URL' })
  avatar: string;

  @Column({ length: 100, nullable: true, comment: '微信openid' })
  wxOpenid: string;

  @OneToMany(() => Match, (match) => match.worker)
  matches: Match[];

  @OneToMany(() => Message, (message) => message.worker)
  messages: Message[];

  @CreateDateColumn({ comment: '创建时间' })
  createdAt: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updatedAt: Date;
}

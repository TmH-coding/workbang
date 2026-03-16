import { DataSource } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

/**
 * Seed script: populates the database with sample data for development/testing.
 * Run with: npm run seed
 */
async function runSeed() {
  const dataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    username: process.env.DB_USERNAME || 'workbang',
    password: process.env.DB_PASSWORD || 'workbang123',
    database: process.env.DB_DATABASE || 'workbang',
    charset: 'utf8mb4',
    synchronize: false,
  });

  await dataSource.initialize();
  console.log('Database connected for seeding...');

  const queryRunner = dataSource.createQueryRunner();

  try {
    // ===== Agents =====
    const agentId = uuidv4();
    await queryRunner.query(
      `INSERT INTO agents (id, phone, name, region, level, totalCommission, workerCount)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [agentId, '13900001111', '王经纪人', '深圳市龙华区', 'gold', 52340, 326],
    );
    console.log('Agent seeded.');

    // ===== Companies =====
    const companyIds = [uuidv4(), uuidv4(), uuidv4()];

    await queryRunner.query(
      `INSERT INTO companies (id, name, industry, contactName, contactPhone, address, scale, rating)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        companyIds[0], '鑫达电子科技有限公司', '电子制造', '张经理', '13800001001', '深圳市龙华区大浪街道XX工业园', '500-999人', 4.5,
        companyIds[1], '顺丰速运有限公司', '物流仓储', '李经理', '13800001002', '深圳市宝安区XX物流园', '1000人以上', 4.8,
        companyIds[2], '百世物流园', '物流仓储', '王经理', '13800001003', '深圳市光明区XX产业园', '100-499人', 4.2,
      ],
    );
    console.log('Companies seeded.');

    // ===== Jobs =====
    const jobIds = [uuidv4(), uuidv4(), uuidv4()];

    await queryRunner.query(
      `INSERT INTO jobs (id, title, companyId, agentId, jobType, salaryMin, salaryMax, headcount, filledCount, benefits, description, workAddress, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        jobIds[0], '电子厂普工', companyIds[0], agentId, 'general_worker', 6000, 8000, 30, 18,
        'free_meals,free_housing,social_insurance,ac_workshop',
        '负责电子产品组装、检测、包装等工作。流水线作业，坐班为主，简单易学。',
        '深圳市龙华区大浪街道XX工业园', 'open',

        jobIds[1], '仓库理货员', companyIds[1], agentId, 'general_worker', 5500, 7000, 15, 5,
        'free_housing,social_insurance,housing_fund',
        '负责仓库货物的分拣、理货、上架工作。两班倒。',
        '深圳市宝安区XX物流园', 'open',

        jobIds[2], '叉车司机', companyIds[2], agentId, 'forklift', 7000, 9000, 3, 3,
        'free_meals,free_housing',
        '负责仓库叉车搬运作业，需持有叉车操作证。',
        '深圳市光明区XX产业园', 'full',
      ],
    );
    console.log('Jobs seeded.');

    // ===== Workers =====
    const workerIds = [uuidv4(), uuidv4(), uuidv4(), uuidv4(), uuidv4()];

    await queryRunner.query(
      `INSERT INTO workers (id, phone, name, gender, age, education, skills, expectedSalaryMin, expectedSalaryMax, expectedLocation, availableDate, creditScore, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
              (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        workerIds[0], '13812345678', '张建国', 'male', 32, 'junior_high',
        'general_worker,forklift,assembly_line', 6000, 8000, '深圳市龙华区', '随时', 85, 'free',

        workerIds[1], '13812345679', '刘小花', 'female', 28, 'high',
        'assembly_line,qc', 5000, 7000, '深圳市宝安区', '随时', 92, 'working',

        workerIds[2], '13812345680', '李强', 'male', 45, 'primary',
        'loading,security', 5000, 6000, '深圳市光明区', '随时', 70, 'free',

        workerIds[3], '13812345681', '王大力', 'male', 35, 'junior_high',
        'forklift,welder', 6000, 9000, '深圳市坪山区', '随时', 88, 'working',

        workerIds[4], '13812345682', '赵明', 'male', 25, 'junior_high',
        'general_worker', 5000, 6000, '深圳市龙岗区', '随时', 20, 'blacklisted',
      ],
    );
    console.log('Workers seeded.');

    console.log('\n✅ Seed completed successfully!');
    console.log(`   Agent ID:    ${agentId}`);
    console.log(`   Companies:   ${companyIds.length}`);
    console.log(`   Jobs:        ${jobIds.length}`);
    console.log(`   Workers:     ${workerIds.length}`);
  } catch (error) {
    console.error('Seed failed:', error);
  } finally {
    await dataSource.destroy();
  }
}

runSeed();

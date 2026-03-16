import { Injectable, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class UploadService {
  private uploadDir: string;

  constructor() {
    // In production, use Aliyun OSS. For development, use local storage.
    this.uploadDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadImage(file: Express.Multer.File): Promise<string> {
    if (!file) {
      throw new BadRequestException('请选择要上传的文件');
    }

    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedMimes.includes(file.mimetype)) {
      throw new BadRequestException('仅支持 JPG/PNG/WebP 格式');
    }

    const maxSize = parseInt(process.env.MAX_FILE_SIZE, 10) || 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new BadRequestException('文件大小不能超过 5MB');
    }

    if (process.env.NODE_ENV === 'production' && process.env.ALI_OSS_BUCKET) {
      return this.uploadToOSS(file);
    }

    return this.uploadToLocal(file);
  }

  async uploadImages(files: Express.Multer.File[]): Promise<string[]> {
    if (!files || files.length === 0) {
      throw new BadRequestException('请选择要上传的文件');
    }
    if (files.length > 9) {
      throw new BadRequestException('最多上传9张图片');
    }

    const urls: string[] = [];
    for (const file of files) {
      const url = await this.uploadImage(file);
      urls.push(url);
    }
    return urls;
  }

  // Local file storage (development)
  private async uploadToLocal(file: Express.Multer.File): Promise<string> {
    const ext = path.extname(file.originalname);
    const filename = `${uuidv4()}${ext}`;
    const filepath = path.join(this.uploadDir, filename);

    fs.writeFileSync(filepath, file.buffer);

    const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
    return `${baseUrl}/uploads/${filename}`;
  }

  // Aliyun OSS storage (production)
  private async uploadToOSS(file: Express.Multer.File): Promise<string> {
    // Dynamic import to avoid issues when ali-oss is not configured
    const OSS = require('ali-oss');
    const client = new OSS({
      region: process.env.ALI_OSS_REGION,
      accessKeyId: process.env.ALI_OSS_ACCESS_KEY,
      accessKeySecret: process.env.ALI_OSS_ACCESS_SECRET,
      bucket: process.env.ALI_OSS_BUCKET,
    });

    const ext = path.extname(file.originalname);
    const objectKey = `images/${uuidv4()}${ext}`;

    const result = await client.put(objectKey, file.buffer);
    return result.url;
  }
}

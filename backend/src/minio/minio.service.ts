import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

@Injectable()
export class MinioService implements OnModuleInit {
  private client: Minio.Client;
  private readonly bucket = 'quinc-produits';

  constructor(private config: ConfigService) {}

  async onModuleInit() {
    this.client = new Minio.Client({
      endPoint: this.config.get('MINIO_HOST', 'localhost'),
      port: this.config.get('MINIO_PORT', 9000),
      useSSL: false,
      accessKey: this.config.get('MINIO_ACCESS_KEY', 'minio'),
      secretKey: this.config.get('MINIO_SECRET_KEY', 'minio123'),
    });

    const exists = await this.client.bucketExists(this.bucket);
    if (!exists) {
      await this.client.makeBucket(this.bucket);
    }
  }

  async putObject(key: string, buffer: Buffer, size: number, mimetype: string): Promise<void> {
    await this.client.putObject(this.bucket, key, buffer, size, {
      'Content-Type': mimetype,
    });
  }

  async getObject(key: string) {
    return this.client.getObject(this.bucket, key);
  }
}

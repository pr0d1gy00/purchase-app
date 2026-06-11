import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class Product extends Model {
  static table = 'products';
  @field('name') name: string;
  @field('barcode') barcode?: string;
  @field('category_id') categoryId: string;
  @field('metadata') metadata?: string;
  @field('user_id') userId: string;
  @readonly @date('created_at') createdAt: number;
  @readonly @date('updated_at') updatedAt: number;
  @date('deleted_at') deletedAt?: number;
}

import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class Store extends Model {
  static table = 'stores';
  @field('name') name: string;
  @field('location') location?: string;
  @field('user_id') userId: string;
  @readonly @date('created_at') createdAt: number;
  @readonly @date('updated_at') updatedAt: number;
  @date('deleted_at') deletedAt?: number;
}

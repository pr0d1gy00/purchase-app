import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class Purchase extends Model {
  static table = 'purchases';
  @field('store_id') storeId: string;
  @field('purchase_group_id') purchaseGroupId?: string;
  @date('date') date: number;
  @field('total_in_usd') totalInUsd: number;
  @field('total_in_local') totalInLocal: number;
  @field('exchange_rate_snapshot') exchangeRateSnapshot: number;
  @field('metadata') metadata?: string;
  @field('user_id') userId: string;
  @readonly @date('created_at') createdAt: number;
  @readonly @date('updated_at') updatedAt: number;
  @date('deleted_at') deletedAt?: number;
}

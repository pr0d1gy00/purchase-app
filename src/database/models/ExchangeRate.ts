import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class ExchangeRate extends Model {
  static table = 'exchange_rates';
  @field('base_currency') baseCurrency: string;
  @field('target_currency') targetCurrency: string;
  @field('rate') rate: number;
  @date('date') date: number;
  @field('is_active') isActive: boolean;
  @field('source') source?: string;
  @field('metadata') metadata?: string;
  @field('user_id') userId?: string;
  @readonly @date('created_at') createdAt: number;
  @readonly @date('updated_at') updatedAt: number;
  @date('deleted_at') deletedAt?: number;
}

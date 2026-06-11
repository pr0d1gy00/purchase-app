import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class PurchaseItem extends Model {
  static table = 'purchase_items';
  @field('purchase_id') purchaseId: string;
  @field('product_id') productId: string;
  @field('quantity') quantity: number;
  @field('original_price') originalPrice: number;
  @field('original_currency') originalCurrency: string;
  @field('applied_exchange_rate') appliedExchangeRate: number;
  @field('price_in_usd') priceInUsd: number;
  @field('local_currency_price') localCurrencyPrice: number;
  @field('local_currency') localCurrency: string;
  @field('exchange_rate_source') exchangeRateSource?: string;
  @readonly @date('created_at') createdAt: number;
  @readonly @date('updated_at') updatedAt: number;
  @date('deleted_at') deletedAt?: number;
}

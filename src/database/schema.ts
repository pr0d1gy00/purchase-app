import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const schema = appSchema({
  version: 1, // Si en el futuro cambiamos columnas, subimos este número a 2
  tables: [
    tableSchema({
      name: 'categories',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'metadata', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string', isOptional: true }, // null = global admin
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'purchase_groups', // La genialidad que se te ocurrió antes
      columns: [
        { name: 'name', type: 'string' },
        { name: 'user_id', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'stores',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'location', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'products',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'barcode', type: 'string', isOptional: true },
        { name: 'category_id', type: 'string' },
        { name: 'metadata', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'purchases',
      columns: [
        { name: 'store_id', type: 'string' },
        { name: 'purchase_group_id', type: 'string', isOptional: true },
        { name: 'date', type: 'number' },
        { name: 'total_in_usd', type: 'number' },
        { name: 'total_in_local', type: 'number' },
        { name: 'exchange_rate_snapshot', type: 'number' },
        { name: 'metadata', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'purchase_items',
      columns: [
        { name: 'purchase_id', type: 'string' },
        { name: 'product_id', type: 'string' },
        { name: 'quantity', type: 'number' },
        { name: 'original_price', type: 'number' },
        { name: 'original_currency', type: 'string' },
        { name: 'applied_exchange_rate', type: 'number' },
        { name: 'price_in_usd', type: 'number' },
        { name: 'local_currency_price', type: 'number' },
        { name: 'local_currency', type: 'string' },
        { name: 'exchange_rate_source', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    }),
    tableSchema({
      name: 'exchange_rates',
      columns: [
        { name: 'base_currency', type: 'string' },
        { name: 'target_currency', type: 'string' },
        { name: 'rate', type: 'number' },
        { name: 'date', type: 'number' },
        { name: 'is_active', type: 'boolean' },
        { name: 'source', type: 'string', isOptional: true },
        { name: 'metadata', type: 'string', isOptional: true },
        { name: 'user_id', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
        { name: 'deleted_at', type: 'number', isOptional: true },
      ]
    })
  ]
})

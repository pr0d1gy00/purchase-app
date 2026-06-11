import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { schema } from './schema';

import { Category } from './models/Category';
import { Store } from './models/Store';
import { PurchaseGroup } from './models/PurchaseGroup';
import { Product } from './models/Product';
import { ExchangeRate } from './models/ExchangeRate';
import { Purchase } from './models/Purchase';
import { PurchaseItem } from './models/PurchaseItem';

const adapter = new SQLiteAdapter({
    schema,
    jsi: true,
    onSetUpError: error => {
        console.error("Database failed to load", error);
    }
});

export const database = new Database({
    adapter,
    modelClasses: [
        Category,
        Store,
        PurchaseGroup,
        Product,
        ExchangeRate,
        Purchase,
        PurchaseItem
    ],
});

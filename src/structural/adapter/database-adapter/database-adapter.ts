import { Database } from './database.interface.js';
import { JavaApplication } from './java-application.js';

export class DatabaseAdapter extends JavaApplication implements Database {
  insert(record: unknown): boolean {
    console.log('[Adapter] INSERT');
    super.insertObject(record);
    return true;
  }

  update(record: unknown): boolean {
    console.log('[Adapter] UPDATE:', record);
    return true;
  }

  delete(record: unknown): boolean {
    console.log('[Adapter] DELETE:', record);
    return true;
  }

  get(record: unknown): unknown {
    console.log('[Adapter] GET:', record);
    return record;
  }
}

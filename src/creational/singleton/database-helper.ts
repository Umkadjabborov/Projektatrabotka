export class DatabaseHelper {
  private static instance?: DatabaseHelper;

  private constructor() {}

  static getInstance(): DatabaseHelper {
    DatabaseHelper.instance ??= new DatabaseHelper();
    return DatabaseHelper.instance;
  }

  getData(): string {
    console.log('[DB] Ma’lumotlar olinmoqda');
    return 'database-data';
  }

  executeQuery(query: string): boolean {
    console.log(`[DB] ${query}`);
    return true;
  }
}

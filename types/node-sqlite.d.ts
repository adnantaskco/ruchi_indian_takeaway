declare module "node:sqlite" {
  export interface StatementResultingChanges {
    changes: number | bigint;
    lastInsertRowid: number | bigint;
  }

  export interface StatementSync {
    run(...params: Array<string | number | bigint | Uint8Array | null>): StatementResultingChanges;
    get(...params: Array<string | number | bigint | Uint8Array | null>): Record<string, unknown> | undefined;
    all(...params: Array<string | number | bigint | Uint8Array | null>): Array<Record<string, unknown>>;
  }

  export interface DatabaseSyncOptions {
    open?: boolean;
    readOnly?: boolean;
  }

  export class DatabaseSync {
    constructor(location: string, options?: DatabaseSyncOptions);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}

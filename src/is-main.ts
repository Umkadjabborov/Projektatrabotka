import { pathToFileURL } from 'node:url';

export function isMainModule(importMetaUrl: string): boolean {
  return process.argv[1] !== undefined
    && importMetaUrl === pathToFileURL(process.argv[1]).href;
}

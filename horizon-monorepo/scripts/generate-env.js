#!/usr/bin/env node
const fs   = require('fs');
const path = require('path');

const workspaceRoot = path.resolve(__dirname, '../'); 

const outDir  = path.join(
  workspaceRoot,
  'apps',
  'horizon-monorepo',
  'src',
  'environments'
);
const outFile = path.join(outDir, 'generated-env.ts');

fs.mkdirSync(outDir, { recursive: true });

const vars = {
  computerName:      process.env.COMPUTERNAME      || 'unknown',
  userName:          process.env.USERNAME          || 'unknown',
  os:                process.env.OS                || 'unknown',
  processorRevision: process.env.PROCESSOR_REVISION || 'unknown',
};

const content = `
export const generatedEnv = {
  computerName:      '${vars.computerName}',
  userName:          '${vars.userName}',
  os:                '${vars.os}',
  processorRevision: '${vars.processorRevision}',
} as const;
`;

fs.writeFileSync(outFile, content, 'utf8');

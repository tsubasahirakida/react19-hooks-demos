import { readFileSync } from 'node:fs'
import { relative } from 'node:path'

// Effect に関わる2つのルールの指摘だけを、ファイル名と行番号の一覧にする
const targetRules = new Set(['react-hooks/set-state-in-effect', 'react-hooks/exhaustive-deps'])
const results = JSON.parse(readFileSync('eslint-report.json', 'utf8'))

for (const result of results) {
  for (const message of result.messages) {
    if (!targetRules.has(message.ruleId)) continue
    const firstLine = message.message.split('\n')[0]
    console.log(`${relative(process.cwd(), result.filePath)}:${message.line}  ${message.ruleId}  ${firstLine}`)
  }
}

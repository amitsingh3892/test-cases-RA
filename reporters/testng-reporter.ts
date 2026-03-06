import type { Reporter, FullResult, TestCase, TestResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toTestNGStatus(status: string): string {
  if (status === 'passed') return 'PASS';
  if (status === 'failed' || status === 'unexpected') return 'FAIL';
  if (status === 'skipped') return 'SKIP';
  return 'PASS';
}

export default class TestNGReporter implements Reporter {
  private entries: Array<{ test: TestCase; result: TestResult }> = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    this.entries.push({ test, result });
  }

  onEnd(result: FullResult): void {
    const passed = this.entries.filter(e => e.result.status === 'passed').length;
    const failed = this.entries.filter(e => e.result.status === 'failed' || e.result.status === 'unexpected').length;
    const skipped = this.entries.filter(e => e.result.status === 'skipped').length;
    const total = this.entries.length;

    const groups = new Map<string, Array<{ test: TestCase; result: TestResult }>>();
    for (const { test, result } of this.entries) {
      const suiteName = (test.parent as { title?: string } | undefined)?.title ?? 'default';
      if (!groups.has(suiteName)) groups.set(suiteName, []);
      groups.get(suiteName)!.push({ test, result });
    }

    const now = new Date();
    const startedAt = new Date(now.getTime() - result.duration).toISOString();
    const finishedAt = now.toISOString();

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<testng-results skipped="${skipped}" failed="${failed}" total="${total}" passed="${passed}">
  <reporter-output>
  </reporter-output>
  <suite name="Advisory-Portal-E2E" duration-ms="${result.duration}">
    <groups>
    </groups>
`;

    for (const [suiteName, tests] of groups) {
      const suiteDuration = tests.reduce((s, t) => s + t.result.duration, 0);
      xml += `    <test name="${escapeXml(suiteName)}" duration-ms="${suiteDuration}">
      <class name="e2e.${escapeXml(suiteName.replace(/\s+/g, '_'))}">
`;
      for (const { test, result } of tests) {
        const status = toTestNGStatus(result.status);
        const durationMs = Math.round(result.duration);
        const start = new Date().toISOString();
        const end = new Date().toISOString();
        xml += `        <test-method name="${escapeXml(test.title)}" status="${status}" duration-ms="${durationMs}" started-at="${start}" finished-at="${end}"`;
        if (result.error) {
          const msg = escapeXml(result.error.message?.split('\n')[0] ?? 'Error');
          xml += `>\n          <exception class="Error">\n            <message><![CDATA[${msg}]]></message>\n          </exception>\n        </test-method>\n`;
        } else {
          xml += ` />\n`;
        }
      }
      xml += `      </class>
    </test>
`;
    }

    xml += `  </suite>
</testng-results>
`;

    const outDir = process.env.PLAYWRIGHT_REPORT_DIR || process.cwd();
    const outputPath = path.join(outDir, 'test-results', 'testng-results.xml');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, xml, 'utf8');
  }
}

import { describe, expect, it } from 'vitest';

import { extractSubagentModels } from '@renderer/utils/modelExtractor';
import { parseModelString } from '@shared/utils/modelParser';

import type { Process } from '@renderer/types/data';

describe('extractSubagentModels', () => {
  const process = {
    messages: [
      { type: 'user', model: 'MiniMax-M3' },
      { type: 'assistant', model: '<synthetic>' },
      { type: 'assistant', model: 'custom-unknown' },
      { type: 'assistant', model: 'MiniMax-M4' },
      { type: 'assistant', model: 'MiniMax-M3' },
    ],
  } as Process;

  it('uses the first recognized assistant model, even after an unknown model', () => {
    expect(extractSubagentModels([process, process], null)).toEqual([
      parseModelString('MiniMax-M4'),
    ]);
  });

  it('keeps a subagent using the main model out of the list', () => {
    expect(extractSubagentModels([process], parseModelString('MiniMax-M4'))).toEqual([]);
  });
});

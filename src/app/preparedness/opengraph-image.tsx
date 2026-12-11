import { sheet, OG_SIZE, OG_TYPE } from '../control-room/og';

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = 'The Last Mile — Crises Cinema';

export default async function Image() {
  return sheet({ credit: 'CRISES CINEMA',
    title: 'The Last Mile',
    line: 'EVERYTHING WORKS UNTIL THE WARNING HAS TO REACH A PERSON',
    phase: 'A FIELD REPORT',
  });
}

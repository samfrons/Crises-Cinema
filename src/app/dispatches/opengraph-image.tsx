import { sheet, OG_SIZE, OG_TYPE } from '../control-room/og';

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = 'Dispatches from the Ground — Crises Cinema';

export default async function Image() {
  return sheet({ credit: 'CRISES CINEMA',
    title: 'Dispatches from the Ground',
    line: 'THE REAL THING, AS FILMED',
    phase: 'DISPATCHES FROM THE GROUND',
  });
}

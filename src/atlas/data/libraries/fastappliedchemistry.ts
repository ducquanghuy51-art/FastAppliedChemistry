import { VERSION } from 'fastappliedchemistry';
import type { JsApiItem, JsLibrary } from '../../types/atlas';
import { PILLARS_1_TO_3 } from './fastappliedchemistry-part1';
import { PILLARS_4_TO_7 } from './fastappliedchemistry-part2';

const majorGroups = [...PILLARS_1_TO_3, ...PILLARS_4_TO_7] as const;

const groupCount = majorGroups.reduce((sum, mg) => sum + mg.groups.length, 0);
const itemCount = majorGroups.reduce(
  (sum, mg) => sum + mg.groups.reduce((gSum, g) => gSum + g.items.length, 0),
  0
);

export const FASTAPPLIEDCHEMISTRY_LIBRARY: JsLibrary = {
  id: 'fastappliedchemistry',
  name: 'FastAppliedChemistry',
  packageName: 'fastappliedchemistry',
  version: VERSION,
  description:
    'Thư viện tính toán thuần (pure functional, zero dependencies, deepFreeze) và dựng hình SceneIR đa lớp cho Hóa học Ứng dụng & Chuyên đề Học tập Hóa học THPT / Bồi dưỡng HSG.',
  majorGroups,
  itemCount,
  groupCount,
};

export function flattenLibraryItems(library: JsLibrary): readonly JsApiItem[] {
  const out: JsApiItem[] = [];
  for (const pillar of library.majorGroups) {
    for (const group of pillar.groups) {
      for (const item of group.items) {
        out.push(item);
      }
    }
  }
  return out;
}

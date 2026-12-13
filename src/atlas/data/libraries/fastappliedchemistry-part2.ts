import type { JsMajorGroup } from '../../types/atlas';

export const PILLARS_4_TO_7: readonly JsMajorGroup[] = [
  // ==========================================================================
  // TRỤ CỘT 4: Giao diện, Theme & Màu sắc (themes-presets, themes-scope, themes-color-wcag)
  // ==========================================================================
  {
    id: 'pillar-4-themes',
    scope: 'public',
    name: '4. Giao diện, Theme & Màu sắc',
    description: 'Hệ thống 12 ThemeId đồng nhất toàn hệ sinh thái webdocs cùng bộ kiểm định độ tương phản WCAG 2.1 AA.',
    groups: [
      {
        id: 'themes-presets',
        name: 'Bộ 12 Theme chuẩn (themes-presets)',
        description: '7 theme sáng/sách giáo khoa và 5 theme tối/kỹ thuật đạt chuẩn độ tương phản >= 4.5.',
        items: [
          {
            id: 'fac-theme-ids',
            groupId: 'themes-presets',
            name: 'THEME_IDS',
            title: 'Danh sách 12 ThemeId tiêu chuẩn',
            kind: 'const',
            subpath: './themes',
            summary: 'Mảng bất biến liệt kê đầy đủ 12 mã giao diện chuẩn webdocs (sgk-vietnam đến risograph-studio).',
            definition: 'Ánh xạ 1-1 sang @webdocs/scene-renderer cho Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'THEME_SPECS', targetId: 'fac-theme-specs', note: 'Từ điển cấu hình 12 theme' }],
            syntax: { signature: 'const THEME_IDS: readonly ThemeId[]', parameters: [] },
            preferredTab: 'swatches',
            exampleCode: `import { THEME_IDS, listThemes } from 'fastappliedchemistry/themes';
return { count: THEME_IDS.length, ids: THEME_IDS, themes: listThemes() };`,
          },
          {
            id: 'fac-theme-specs',
            groupId: 'themes-presets',
            name: 'THEME_SPECS',
            title: 'Từ điển thông số đầy đủ của 12 ThemeSpec',
            kind: 'const',
            subpath: './themes',
            summary: 'Bản đồ từ ThemeId sang ThemeSpec (meta, showBackground, slots màu canvas/grid/axis/ink/series).',
            definition: 'Mọi slot màu ink/canvas đều đảm bảo tỉ số tương phản WCAG AA (>= 4.5).',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'getTheme', targetId: 'fac-get-theme', note: 'Lấy 1 ThemeSpec theo ID' }],
            syntax: { signature: 'const THEME_SPECS: Readonly<Record<ThemeId, ThemeSpec>>', parameters: [] },
            preferredTab: 'swatches',
            exampleCode: `import { THEME_SPECS, contrastRatio } from 'fastappliedchemistry/themes';
const themes = Object.values(THEME_SPECS);
const minContrast = Math.min(...themes.map((t) => contrastRatio(t.slots.ink, t.slots.canvas)));
return { totalThemes: themes.length, minContrastRatio: minContrast, themes };`,
          },
        ],
      },
      {
        id: 'themes-scope',
        name: 'Tra cứu & lọc Theme (themes-scope)',
        description: 'Tra cứu an toàn ThemeSpec theo ID hoặc lọc theo chế độ sáng/tối.',
        items: [
          {
            id: 'fac-get-theme',
            groupId: 'themes-scope',
            name: 'getTheme',
            title: 'Lấy ThemeSpec theo mã ThemeId',
            kind: 'function',
            subpath: './themes',
            summary: 'Trả về ThemeSpec bất biến tương ứng với ThemeId, ném NOT_FOUND nếu mã không hợp lệ.',
            definition: 'Dùng khi cần truy xuất bảng màu chuẩn cho một ấn phẩm hoặc bài giảng cụ thể.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'resolveTheme', targetId: 'fac-resolve-theme', note: 'Chấp nhận ThemeId hoặc ThemeSpec' }],
            syntax: {
              signature: 'getTheme(id: ThemeId): ThemeSpec',
              parameters: [{ name: 'id', type: 'ThemeId', required: true, description: 'Một trong 12 ThemeId chuẩn.' }],
              returnType: 'ThemeSpec',
            },
            preferredTab: 'swatches',
            exampleCode: `import { getTheme } from 'fastappliedchemistry/themes';
return getTheme('blueprint-cad');`,
          },
          {
            id: 'fac-resolve-theme',
            groupId: 'themes-scope',
            name: 'resolveTheme',
            title: 'Chuẩn hóa ThemeId hoặc ThemeSpec',
            kind: 'function',
            subpath: './themes',
            summary: 'Trả về ThemeSpec mặc định (sgk-vietnam) khi undefined, hoặc phân giải từ ID/object truyền vào.',
            definition: 'Hàm tiện ích nội bộ & công khai cho các builder SceneIR và driver.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'getTheme', targetId: 'fac-get-theme', note: 'Tra cứu chính xác theo ID' }],
            syntax: {
              signature: 'resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec',
              parameters: [{ name: 'idOrSpec', type: 'ThemeId | ThemeSpec', required: false, description: 'Mã theme hoặc đối tượng ThemeSpec.' }],
              returnType: 'ThemeSpec',
            },
            preferredTab: 'swatches',
            exampleCode: `import { resolveTheme } from 'fastappliedchemistry/themes';
return { theme: resolveTheme('chalkboard-atelier') };`,
          },
          {
            id: 'fac-list-themes',
            groupId: 'themes-scope',
            name: 'listThemes',
            title: 'Liệt kê danh sách Theme theo chế độ sáng/tối',
            kind: 'function',
            subpath: './themes',
            summary: 'Lọc toàn bộ 12 theme hoặc tách riêng 7 theme sáng ("light") và 5 theme tối ("dark").',
            definition: 'Hỗ trợ xây dựng bộ chọn giao diện trong các công cụ biên tập bài giảng.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'THEME_IDS', targetId: 'fac-theme-ids', note: 'Danh sách ID' }],
            syntax: {
              signature: 'listThemes(mode?: "light" | "dark"): readonly ThemeSpec[]',
              parameters: [{ name: 'mode', type: '"light" | "dark"', required: false, description: 'Bỏ trống để lấy tất cả 12 theme.' }],
              returnType: 'readonly ThemeSpec[]',
            },
            preferredTab: 'swatches',
            exampleCode: `import { listThemes } from 'fastappliedchemistry/themes';
const darkThemes = listThemes('dark');
return { mode: 'dark', count: darkThemes.length, themes: darkThemes };`,
          },
        ],
      },
      {
        id: 'themes-color-wcag',
        name: 'Kiểm định màu sắc & WCAG AA (themes-color-wcag)',
        description: 'Tính độ tương phản màu sắc thuần toán học theo chuẩn W3C WCAG 2.1.',
        items: [
          {
            id: 'fac-contrast-ratio',
            groupId: 'themes-color-wcag',
            name: 'contrastRatio',
            title: 'Tính tỉ số tương phản màu WCAG 2.1',
            kind: 'function',
            subpath: './themes',
            summary: 'Tính tỉ số tương phản (1.00–21.00) giữa hai mã màu hex theo độ chói tương đối sRGB.',
            definition: 'Đảm bảo văn bản và sơ đồ hóa học luôn dễ đọc cả trên máy chiếu lẫn bản in.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'isWcagAA', targetId: 'fac-is-wcag-aa', note: 'Kiểm tra ngưỡng AA' }],
            syntax: {
              signature: 'contrastRatio(foregroundHex: string, backgroundHex: string): number',
              parameters: [
                { name: 'foregroundHex', type: 'string', required: true, description: 'Mã màu chữ/nét dạng #RRGGBB.' },
                { name: 'backgroundHex', type: 'string', required: true, description: 'Mã màu nền dạng #RRGGBB.' },
              ],
              returnType: 'number',
            },
            preferredTab: 'metrics',
            exampleCode: `import { contrastRatio, getTheme } from 'fastappliedchemistry/themes';
const sgk = getTheme('sgk-vietnam');
const cad = getTheme('blueprint-cad');
return {
  sgkInkVsCanvas: contrastRatio(sgk.slots.ink, sgk.slots.canvas),
  sgkPrimaryVsCanvas: contrastRatio(sgk.slots.primary, sgk.slots.canvas),
  cadInkVsCanvas: contrastRatio(cad.slots.ink, cad.slots.canvas),
};`,
          },
          {
            id: 'fac-is-wcag-aa',
            groupId: 'themes-color-wcag',
            name: 'isWcagAA',
            title: 'Kiểm tra đạt chuẩn WCAG AA',
            kind: 'function',
            subpath: './themes',
            summary: 'Kiểm tra cặp màu có đạt >= 4.5 (chữ thường) hoặc >= 3.0 (chữ lớn) theo tiêu chuẩn WCAG 2.1 AA.',
            definition: 'Dùng trong bộ kiểm thử tự động của mọi gói js-compute-packages.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'contrastRatio', targetId: 'fac-contrast-ratio', note: 'Tính giá trị số' }],
            syntax: {
              signature: 'isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean',
              parameters: [
                { name: 'foregroundHex', type: 'string', required: true, description: 'Màu tiền cảnh.' },
                { name: 'backgroundHex', type: 'string', required: true, description: 'Màu nền.' },
                { name: 'largeText', type: 'boolean', required: false, description: 'Đặt true cho tiêu đề lớn (ngưỡng 3.0).' },
              ],
              returnType: 'boolean',
            },
            preferredTab: 'metrics',
            exampleCode: `import { THEME_IDS, getTheme, isWcagAA } from 'fastappliedchemistry/themes';
const allPass = THEME_IDS.every((id) => {
  const t = getTheme(id);
  return isWcagAA(t.slots.ink, t.slots.canvas);
});
return { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };`,
          },
          {
            id: 'fac-is-theme-id',
            groupId: 'themes-color-wcag',
            name: 'isThemeId',
            title: 'Type guard kiểm tra ThemeId hợp lệ',
            kind: 'function',
            subpath: './themes',
            summary: 'Kiểm tra giá trị bất kỳ có thuộc danh sách 12 ThemeId chuẩn hay không.',
            definition: 'Bảo vệ an toàn kiểu khi nhận cấu hình giao diện từ người dùng hoặc URL.',
            modules: [{ name: 'fastappliedchemistry/themes', purpose: 'Subpath ./themes' }],
            relatedApis: [{ name: 'THEME_IDS', targetId: 'fac-theme-ids', note: 'Danh sách hợp lệ' }],
            syntax: {
              signature: 'isThemeId(value: unknown): value is ThemeId',
              parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Giá trị cần kiểm tra.' }],
              returnType: 'boolean',
            },
            preferredTab: 'metrics',
            exampleCode: `import { isThemeId } from 'fastappliedchemistry/themes';
return {
  sgkVietnam: isThemeId('sgk-vietnam'),
  obsidianGlass: isThemeId('obsidian-glass'),
  randomName: isThemeId('neon-custom'),
};`,
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TRỤ CỘT 5: Đồ họa, Bảng biểu & Tuần tự hóa (graphics-scene, graphics-render, graphics-tables-exports)
  // ==========================================================================
  {
    id: 'pillar-5-graphics',
    scope: 'public',
    name: '5. Đồ họa, Bảng biểu & Tuần tự hóa',
    description: 'Kiến trúc SceneIR tách lớp (layers), 6 bộ dựng sơ đồ Hóa học Ứng dụng, Driver SVG/Canvas và bảng dữ liệu CSV.',
    groups: [
      {
        id: 'graphics-scene',
        name: 'Dựng hình SceneIR & tiện ích tọa độ (graphics-scene)',
        description: 'Tạo SceneIR bất biến đa lớp cho Tam giác cháy nổ, Tháp chưng cất, Cơ chế mũi tên cong, Giản đồ CFT, Dụng cụ thí nghiệm và trục tọa độ.',
        items: [
          {
            id: 'fac-build-fire-scene',
            groupId: 'graphics-scene',
            name: 'buildFireTriangleScene',
            title: 'Dựng SceneIR Tam giác Cháy nổ & Dải LEL–UEL',
            kind: 'function',
            subpath: './ir',
            summary: 'Dựng sơ đồ 3 lớp tách bước: Tam giác cháy (Nhiên liệu – O₂ – Nhiệt), thanh LEL–UEL và hộp thông số an toàn.',
            definition: 'Hỗ trợ bật/tắt từng lớp (layers) khi trình chiếu từng bước trên Slidekit-Studio & Remotion-Studio.',
            modules: [
              { name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' },
              { name: 'fastappliedchemistry/svg', purpose: 'Xuất SVG' },
            ],
            relatedApis: [{ name: 'analyzeFireTriangle', targetId: 'fac-analyze-fire-triangle', note: 'Tính toán đầu vào' }],
            syntax: {
              signature: 'buildFireTriangleScene(analysis: FireTriangleResult, options?: { width?: number; height?: number; theme?: ThemeId }): SceneIR',
              parameters: [
                { name: 'analysis', type: 'FireTriangleResult', required: true, description: 'Kết quả từ analyzeFireTriangle.' },
                { name: 'options', type: 'SceneOptions', required: false, description: 'Kích thước width/height và ThemeId.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';
import { buildFireTriangleScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const analysis = analyzeFireTriangle({
  fuel: FUEL_PRESETS.gasoline,
  fuelConcentrationPct: 4.2,
  oxygenPct: 21,
  ambientTempC: 30,
  hasSpark: true,
});
const scene = buildFireTriangleScene(analysis, { theme: 'sgk-vietnam' });
return { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-distillation-scene',
            groupId: 'graphics-scene',
            name: 'buildDistillationColumnScene',
            title: 'Dựng SceneIR Tháp Chưng cất Phân đoạn Dầu mỏ',
            kind: 'function',
            subpath: './ir',
            summary: 'Trực quan hóa lò gia nhiệt, tháp 7 đĩa phân đoạn, dải nhiệt độ sôi và biểu đồ thanh hiệu suất sản phẩm từng tầng.',
            definition: 'Tách rõ 3 lớp: thân tháp & lò đun, các đĩa phân đoạn và nhãn sản phẩm/hiệu suất.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'simulateFractionalDistillation', targetId: 'fac-sim-distillation', note: 'Tính toán chưng cất' }],
            syntax: {
              signature: 'buildDistillationColumnScene(result: FractionalDistillationResult, options?: SceneOptions): SceneIR',
              parameters: [
                { name: 'result', type: 'FractionalDistillationResult', required: true, description: 'Kết quả mô phỏng từ simulateFractionalDistillation.' },
                { name: 'options', type: 'SceneOptions', required: false, description: 'Kích thước và ThemeId.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';
import { buildDistillationColumnScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const feed = createCrudeOilFeed('brent', { name: 'Dầu thô Brent Biển Bắc', apiGravity: 38.0, sulfurPct: 0.37, massTonnes: 500 });
const dist = simulateFractionalDistillation(feed);
const scene = buildDistillationColumnScene(dist, { theme: 'nordic-textbook' });
return { title: scene.title, layers: scene.layers.map((l) => l.id), scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-mechanism-scene',
            groupId: 'graphics-scene',
            name: 'buildMechanismScene',
            title: 'Dựng SceneIR Sơ đồ Cơ chế Phản ứng & Mũi tên cong',
            kind: 'function',
            subpath: './ir',
            summary: 'Vẽ các bước sơ cấp, bước quyết định tốc độ (RDS), mũi tên cong biểu diễn dịch chuyển cặp electron và sản phẩm chính.',
            definition: 'Tự động chuyển đổi mũi tên hai ngạnh (cặp electron) vs móc đơn (gốc tự do S_R).',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'simulateOrganicMechanism', targetId: 'fac-sim-mechanism', note: 'Mô phỏng cơ chế' }],
            syntax: {
              signature: 'buildMechanismScene(mechanism: OrganicMechanismResult, options?: SceneOptions): SceneIR',
              parameters: [
                { name: 'mechanism', type: 'OrganicMechanismResult', required: true, description: 'Kết quả mô phỏng cơ chế.' },
                { name: 'options', type: 'SceneOptions', required: false, description: 'Kích thước và ThemeId.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';
import { buildMechanismScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const toluene = createOrganicSubstrate('toluene', {
  name: 'Toluene',
  formula: 'C6H5-CH3',
  degree: 'benzylic',
  functionalGroup: 'arene',
  substituent: '-CH3',
});
const mech = simulateOrganicMechanism('S_EAr', { substrate: toluene, reagent: 'HNO3 / H2SO4 đặc' });
const scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });
return { mechanism: mech.mechanism, directingEffect: mech.directingEffect, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-cft-scene',
            groupId: 'graphics-scene',
            name: 'buildCrystalFieldScene',
            title: 'Dựng SceneIR Giản đồ Tách mức Orbital d (Thuyết CFT)',
            kind: 'function',
            subpath: './ir',
            summary: 'Vẽ giản đồ năng lượng ion tự do → trường cầu → tách mức t₂g/eg (hoặc e/t₂) kèm mũi tên spin, Δ_o và ô màu thực tế.',
            definition: 'Hỗ trợ cả trường bát diện lẫn tứ diện cùng nhãn KaTeX chuẩn xác.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'analyzeComplexCFT', targetId: 'fac-analyze-cft', note: 'Tính toán trường tinh thể' }],
            syntax: {
              signature: 'buildCrystalFieldScene(cft: ComplexCFTResult, options?: SceneOptions): SceneIR',
              parameters: [
                { name: 'cft', type: 'ComplexCFTResult', required: true, description: 'Kết quả từ analyzeComplexCFT.' },
                { name: 'options', type: 'SceneOptions', required: false, description: 'Kích thước và ThemeId.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const feH2O = createCoordinationComplex('fe_h2o6', {
  formula: '[Fe(H2O)6]2+',
  centralMetal: 'Fe',
  oxidationState: 2,
  dElectrons: 6,
  ligand: 'H2O',
  ligandFieldStrength: 'weak',
  coordinationNumber: 6,
  deltaSplittingCm1: 10400,
});
const cft = analyzeComplexCFT(feH2O);
const scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });
return { configuration: cft.configuration, spinState: cft.spinState, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-titration-scene',
            groupId: 'graphics-scene',
            name: 'buildTitrationLabScene',
            title: 'Dựng SceneIR Bộ Burette & Đồ thị Đường cong Chuẩn độ',
            kind: 'function',
            subpath: './ir',
            summary: 'Kết hợp sơ đồ lắp ráp giá đỡ–burette–bình tam giác bên trái và đồ thị chuẩn độ kèm điểm tương đương bên phải.',
            definition: 'Tách riêng 4 lớp: dụng cụ, hệ trục, đường cong và điểm tương đương để trình diễn từng bước.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'computeTitrationCurve', targetId: 'fac-compute-titration', note: 'Tính đường cong chuẩn độ' }],
            syntax: {
              signature: 'buildTitrationLabScene(titration: TitrationCurveResult, options?: SceneOptions): SceneIR',
              parameters: [
                { name: 'titration', type: 'TitrationCurveResult', required: true, description: 'Kết quả từ computeTitrationCurve.' },
                { name: 'options', type: 'SceneOptions', required: false, description: 'Kích thước và ThemeId.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';
import { buildTitrationLabScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const exp = createTitrationExperiment('ch3cooh_naoh', {
  kindType: 'weak-acid-strong-base',
  analyteName: 'CH3COOH',
  titrantName: 'NaOH',
  analyteVolumeMl: 25,
  analyteConcentrationM: 0.1,
  titrantConcentrationM: 0.1,
  pKa: 4.76,
});
const curve = computeTitrationCurve(exp);
const scene = buildTitrationLabScene(curve, { theme: 'sgk-vietnam' });
return { equivalenceVolumeMl: curve.equivalenceVolumeMl, equivalenceYValue: curve.equivalenceYValue, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-ester-scene',
            groupId: 'graphics-scene',
            name: 'buildEsterApparatusScene',
            title: 'Dựng SceneIR Sơ đồ Lắp ráp Bình cầu Điều chế Ester',
            kind: 'function',
            subpath: './ir',
            summary: 'Vẽ bộ dụng cụ chưng cất điều chế ethyl acetate gồm bình cầu đun cách thủy, nhiệt kế, ống sinh hàn Liebig và bình hứng.',
            definition: 'Hiển thị rõ chiều nước lạnh đi vào ở đầu dưới và nước ấm đi ra ở đầu trên (ngược dòng).',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'analyzeLabExperiment', targetId: 'fac-analyze-lab', note: 'Tính hiệu suất phản ứng ester hóa' }],
            syntax: {
              signature: 'buildEsterApparatusScene(options?: { esterName?: string; boilingTempC?: number; theme?: ThemeId }): SceneIR',
              parameters: [{ name: 'options', type: 'EsterSceneOptions', required: false, description: 'Tên ester, nhiệt độ sôi và ThemeId.' }],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const scene = buildEsterApparatusScene({
  esterName: 'Ethyl Acetate (CH₃COOC₂H₅)',
  boilingTempC: 77,
  theme: 'sgk-vietnam',
});
return { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-create-scene-builder',
            groupId: 'graphics-scene',
            name: 'createSceneBuilder',
            title: 'Trình dựng SceneIR dạng chuỗi (Fluent SceneBuilder)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo SceneIR tùy biến theo hệ tọa độ thế giới (setViewport) hoặc tọa độ pixel với polyline, arrow, curvedArrow, text/KaTeX.',
            definition: 'Tuân thủ chuẩn fluent API của guide-003, trả về SceneIR đã deepFreeze.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'buildScene', targetId: 'fac-build-scene', note: 'Lắp ráp đa hình' }],
            syntax: {
              signature: 'createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder',
              parameters: [{ name: 'options', type: 'SceneBuilderOptions', required: false, description: 'width, height, theme, grid, showAxes.' }],
              returnType: 'SceneBuilder',
            },
            preferredTab: 'svg',
            exampleCode: `import { createSceneBuilder } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', grid: true, showAxes: true, title: 'Đường cong áp suất nổ theo % CH4' })
  .setViewport({ x: [0, 18], y: [0, 9] })
  .addPolyline({ id: 'p_curve', points: [[5, 1], [6.5, 4.2], [8.5, 7.6], [9.5, 8.4], [11.5, 6.9], [13.5, 3.8], [15, 1]], width: 2.5 })
  .addCircle({ id: 'peak', center: [9.5, 8.4], radius: 5 })
  .addText({ id: 'peak_lbl', at: [9.8, 8.2], text: 'P_max ≈ 8.4 bar (9.5% CH₄)', latex: 'P_{\\max} \\approx 8.4\\,\\mathrm{bar}' })
  .build();
return { layerCount: scene.layers.length, latexCount: scene.latexLabels.length, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-build-scene',
            groupId: 'graphics-scene',
            name: 'buildScene',
            title: 'Lắp ráp SceneIR đa hình từ Layer hoặc Kết quả Compute',
            kind: 'function',
            subpath: './ir',
            summary: 'Chấp nhận mảng SceneLayer[] hoặc bất kỳ kết quả compute trực quan hóa nào để tạo SceneIR bất biến.',
            definition: 'Hàm đầu vào chuẩn cho @webdocs/scene-renderer.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng SceneIR' }],
            relatedApis: [{ name: 'createSceneBuilder', targetId: 'fac-create-scene-builder', note: 'Dựng SceneIR thủ công' }],
            syntax: {
              signature: 'buildScene(input: BuildSceneInput, options?: SceneBuilderOptions): SceneIR',
              parameters: [
                { name: 'input', type: 'BuildSceneInput', required: true, description: 'SceneLayer[] hoặc kết quả compute hỗ trợ.' },
                { name: 'options', type: 'SceneBuilderOptions', required: false, description: 'ThemeId và kích thước.' },
              ],
              returnType: 'SceneIR',
            },
            preferredTab: 'svg',
            exampleCode: `import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';
import { buildScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const fire = analyzeFireTriangle({ fuel: FUEL_PRESETS.ethanol, fuelConcentrationPct: 6.5, oxygenPct: 21, ambientTempC: 25, hasSpark: true });
const scene = buildScene(fire, { theme: 'blueprint-cad' });
return { theme: scene.theme, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-fit-viewport',
            groupId: 'graphics-scene',
            name: 'fitViewport',
            title: 'Tính khung chiếu tọa độ Viewport2D',
            kind: 'function',
            subpath: './ir',
            summary: 'Ánh xạ miền giá trị thế giới (Bounds2D) vào kích thước khung vẽ kèm vùng lề padding.',
            definition: 'Đảm bảo tỉ lệ chính xác giữa dữ liệu hóa học và tọa độ pixel.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Tiện ích tọa độ' }],
            relatedApis: [{ name: 'toViewportPoint', targetId: 'fac-to-viewport-point', note: 'Biến đổi tọa độ điểm' }],
            syntax: {
              signature: 'fitViewport(bounds: Bounds2D, options?: { width?: number; height?: number; padding?: Partial<Padding> }): Viewport2D',
              parameters: [{ name: 'bounds', type: 'Bounds2D', required: true, description: 'Miền x: [min, max] và y: [min, max].' }],
              returnType: 'Viewport2D',
            },
            preferredTab: 'json',
            exampleCode: `import { fitViewport } from 'fastappliedchemistry/ir';
return fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });`,
          },
          {
            id: 'fac-to-viewport-point',
            groupId: 'graphics-scene',
            name: 'toViewportPoint',
            title: 'Chuyển tọa độ thế giới sang tọa độ pixel',
            kind: 'function',
            subpath: './ir',
            summary: 'Biến đổi điểm [x, y] từ miền khoa học sang [px, py] trên khung SVG/Canvas.',
            definition: 'Tự động đảo trục y theo quy ước đồ họa máy tính.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Tiện ích tọa độ' }],
            relatedApis: [{ name: 'fitViewport', targetId: 'fac-fit-viewport', note: 'Khởi tạo Viewport2D' }],
            syntax: {
              signature: 'toViewportPoint(point: Point2D, viewport: Viewport2D): Point2D',
              parameters: [
                { name: 'point', type: 'Point2D', required: true, description: 'Tọa độ thế giới [x, y].' },
                { name: 'viewport', type: 'Viewport2D', required: true, description: 'Khung chiếu từ fitViewport.' },
              ],
              returnType: 'Point2D',
            },
            preferredTab: 'metrics',
            exampleCode: `import { fitViewport, toViewportPoint } from 'fastappliedchemistry/ir';
const vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });
const eqPoint = toViewportPoint([25, 7], vp);
return { world: '(25 mL, pH 7)', pixelX: eqPoint[0], pixelY: eqPoint[1] };`,
          },
          {
            id: 'fac-nice-ticks',
            groupId: 'graphics-scene',
            name: 'niceTicks',
            title: 'Sinh vạch chia trục đẹp tự động',
            kind: 'function',
            subpath: './ir',
            summary: 'Tính danh sách các mốc chia chẵn (1, 2, 5 × 10ⁿ) trong khoảng [min, max].',
            definition: 'Dùng bởi axesLayer để vẽ nhãn trục pH, thể tích, nhiệt độ và áp suất sắc nét.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Tiện ích trục' }],
            relatedApis: [{ name: 'axesLayer', targetId: 'fac-axes-layer', note: 'Tạo lớp hệ trục' }],
            syntax: {
              signature: 'niceTicks(min: number, max: number, maxTicks?: number): readonly number[]',
              parameters: [
                { name: 'min', type: 'number', required: true, description: 'Giá trị nhỏ nhất.' },
                { name: 'max', type: 'number', required: true, description: 'Giá trị lớn nhất.' },
                { name: 'maxTicks', type: 'number', required: false, description: 'Số vạch mong muốn (mặc định 6).' },
              ],
              returnType: 'readonly number[]',
            },
            preferredTab: 'json',
            exampleCode: `import { niceTicks } from 'fastappliedchemistry/ir';
return { pHTicks: niceTicks(0, 14, 8), volumeTicks: niceTicks(0, 50, 6) };`,
          },
          {
            id: 'fac-axes-layer',
            groupId: 'graphics-scene',
            name: 'axesLayer',
            title: 'Tạo lớp hệ trục & lưới tọa độ (SceneLayer)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tạo lớp SceneLayer hoàn chỉnh gồm lưới, trục có mũi tên, vạch chia và tiêu đề trục X/Y.',
            definition: 'Tự động lấy bảng màu từ ThemeId chỉ định.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng lớp hệ trục' }],
            relatedApis: [{ name: 'legendLayer', targetId: 'fac-legend-layer', note: 'Tạo lớp chú giải' }],
            syntax: {
              signature: 'axesLayer(viewport: Viewport2D, themeId?: ThemeId, options?: AxesOptions): SceneLayer',
              parameters: [
                { name: 'viewport', type: 'Viewport2D', required: true, description: 'Khung tọa độ.' },
                { name: 'themeId', type: 'ThemeId', required: false, description: 'Mã giao diện (mặc định sgk-vietnam).' },
              ],
              returnType: 'SceneLayer',
            },
            preferredTab: 'svg',
            exampleCode: `import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 580, height: 320 });
const scene = buildScene([
  axesLayer(vp, 'sgk-vietnam', { xLabel: 'Thể tích NaOH (mL)', yLabel: 'pH' }),
  legendLayer([{ label: 'Đường chuẩn độ HCl', color: '#1D4ED8' }], { x: 360, y: 24 }),
], { width: 580, height: 320, theme: 'sgk-vietnam', bounds: vp.bounds });
return { scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-legend-layer',
            groupId: 'graphics-scene',
            name: 'legendLayer',
            title: 'Tạo lớp chú giải màu (Legend SceneLayer)',
            kind: 'function',
            subpath: './ir',
            summary: 'Dựng hộp chú giải gồm ô màu đại diện và nhãn văn bản theo bảng màu ThemeSpec.',
            definition: 'Có thể bật/tắt độc lập như một lớp riêng trong SceneIR.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Dựng chú giải' }],
            relatedApis: [{ name: 'axesLayer', targetId: 'fac-axes-layer', note: 'Lớp hệ trục' }],
            syntax: {
              signature: 'legendLayer(entries: readonly LegendEntry[], options?: LegendOptions): SceneLayer',
              parameters: [{ name: 'entries', type: 'readonly { label: string; color: string }[]', required: true, description: 'Danh sách mục chú giải.' }],
              returnType: 'SceneLayer',
            },
            preferredTab: 'svg',
            exampleCode: `import { legendLayer, buildScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const leg = legendLayer([
  { label: 'Vùng an toàn (< LEL)', color: '#0F766E' },
  { label: 'Vùng dễ nổ (LEL – UEL)', color: '#C2410C' },
  { label: 'Vùng giàu nhiên liệu (> UEL)', color: '#B45309' },
], { x: 36, y: 32, theme: 'sgk-vietnam' });
const scene = buildScene([leg], { width: 320, height: 140, theme: 'sgk-vietnam' });
return { scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-hit-test',
            groupId: 'graphics-scene',
            name: 'hitTestScene',
            title: 'Dò đối tượng đồ họa theo tọa độ con trỏ (Hit Testing)',
            kind: 'function',
            subpath: './ir',
            summary: 'Tìm tất cả phần tử đồ họa nằm trong bán kính tolerancePx quanh tọa độ (x, y) sắp theo khoảng cách tăng dần.',
            definition: 'Cho phép lớp UI xây dựng tooltip tương tác trên SVG/Canvas mà không gắn logic vào driver.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Tương tác SceneIR' }],
            relatedApis: [{ name: 'getSceneLatexLabels', targetId: 'fac-get-latex-labels', note: 'Lấy nhãn KaTeX' }],
            syntax: {
              signature: 'hitTestScene(scene: SceneIR, x: number, y: number, tolerancePx?: number): readonly HitTestMatch[]',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'Đối tượng SceneIR.' },
                { name: 'x', type: 'number', required: true, description: 'Hoành độ pixel.' },
                { name: 'y', type: 'number', required: true, description: 'Tung độ pixel.' },
              ],
              returnType: 'readonly HitTestMatch[]',
            },
            preferredTab: 'json',
            exampleCode: `import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';
import { buildFireTriangleScene, hitTestScene } from 'fastappliedchemistry/ir';
const scene = buildFireTriangleScene(analyzeFireTriangle({ fuel: FUEL_PRESETS.methane, fuelConcentrationPct: 8, oxygenPct: 21, ambientTempC: 25, hasSpark: true }));
return { queryPoint: [185, 76], hits: hitTestScene(scene, 185, 76, 24) };`,
          },
          {
            id: 'fac-get-latex-labels',
            groupId: 'graphics-scene',
            name: 'getSceneLatexLabels',
            title: 'Trích xuất danh sách nhãn KaTeX từ SceneIR',
            kind: 'function',
            subpath: './ir',
            summary: 'Trả về mọi nhãn công thức LaTeX kèm tọa độ (x, y) và layerId để lớp trình chiếu overlay bằng KaTeX.',
            definition: 'Đáp ứng hợp đồng tích hợp Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.',
            modules: [{ name: 'fastappliedchemistry/ir', purpose: 'Trích xuất nhãn KaTeX' }],
            relatedApis: [{ name: 'buildCrystalFieldScene', targetId: 'fac-build-cft-scene', note: 'Giản đồ chứa nhiều nhãn KaTeX' }],
            syntax: {
              signature: 'getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[]',
              parameters: [{ name: 'scene', type: 'SceneIR', required: true, description: 'Đối tượng SceneIR.' }],
              returnType: 'readonly SceneLatexLabel[]',
            },
            preferredTab: 'json',
            exampleCode: `import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';
import { buildCrystalFieldScene, getSceneLatexLabels } from 'fastappliedchemistry/ir';
const cft = analyzeComplexCFT(createCoordinationComplex('cu_aq', { formula: '[Cu(H2O)6]2+', centralMetal: 'Cu', oxidationState: 2, dElectrons: 9, ligand: 'H2O', ligandFieldStrength: 'moderate', coordinationNumber: 6, deltaSplittingCm1: 12600 }));
const scene = buildCrystalFieldScene(cft);
return { count: getSceneLatexLabels(scene).length, labels: getSceneLatexLabels(scene) };`,
          },
        ],
      },
      {
        id: 'graphics-render',
        name: 'Trình kết xuất SVG & Canvas (graphics-render)',
        description: 'Driver thuần TypeScript đọc SceneIR để xuất chuỗi SVG sạch script hoặc vẽ lên ngữ cảnh 2D Canvas.',
        items: [
          {
            id: 'fac-render-svg',
            groupId: 'graphics-render',
            name: 'renderSvg',
            title: 'Kết xuất SceneIR thành chuỗi SVG chuẩn',
            kind: 'function',
            subpath: './svg',
            summary: 'Sinh thẻ <svg xmlns="http://www.w3.org/2000/svg"> có cấu trúc <g data-layer="..."> và tuyệt đối không chứa script.',
            definition: 'Hỗ trợ lọc lớp visibleLayers để xuất từng khung hình giảng dạy.',
            modules: [{ name: 'fastappliedchemistry/svg', purpose: 'Subpath ./svg' }],
            relatedApis: [{ name: 'SvgDriver', targetId: 'fac-svg-driver', note: 'Lớp driver đóng gói cấu hình' }],
            syntax: {
              signature: 'renderSvg(scene: SceneIR, options?: SvgRenderOptions): string',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'Đối tượng SceneIR bất biến.' },
                { name: 'options', type: 'SvgRenderOptions', required: false, description: 'responsive, includeBackground, visibleLayers.' },
              ],
              returnType: 'string',
            },
            preferredTab: 'svg',
            exampleCode: `import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const scene = buildEsterApparatusScene({ theme: 'cinema-dark' });
const svg = renderSvg(scene, { responsive: true });
return { bytes: svg.length, scene, svg };`,
          },
          {
            id: 'fac-svg-driver',
            groupId: 'graphics-render',
            name: 'SvgDriver',
            title: 'Lớp trình kết xuất SVG (SvgDriver)',
            kind: 'driver',
            subpath: './svg',
            summary: 'Driver hướng đối tượng lưu cấu hình kết xuất SVG mặc định cho nhiều SceneIR liên tiếp.',
            definition: 'Đảm bảo chữ ký đồng nhất với các gói fastgeo, fastcalc, fastgraph, faststats.',
            modules: [{ name: 'fastappliedchemistry/svg', purpose: 'Subpath ./svg' }],
            relatedApis: [{ name: 'renderSvg', targetId: 'fac-render-svg', note: 'Hàm kết xuất trực tiếp' }],
            syntax: {
              signature: 'new SvgDriver(options?: SvgRenderOptions).render(scene: SceneIR, options?: SvgRenderOptions): string',
              parameters: [{ name: 'options', type: 'SvgRenderOptions', required: false, description: 'Cấu hình mặc định.' }],
              returnType: 'SvgDriver',
            },
            preferredTab: 'svg',
            exampleCode: `import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';
import { SvgDriver } from 'fastappliedchemistry/svg';
const driver = new SvgDriver({ responsive: true });
const scene = buildEsterApparatusScene({ theme: 'manuscript-parchment' });
const svg = driver.render(scene);
return { driverKind: driver.kind, scene, svg };`,
          },
          {
            id: 'fac-render-canvas',
            groupId: 'graphics-render',
            name: 'renderCanvas',
            title: 'Kết xuất SceneIR lên bề mặt Canvas 2D',
            kind: 'function',
            subpath: './canvas',
            summary: 'Vẽ toàn bộ các nguyên thủy hình học và mũi tên cong của SceneIR lên CanvasContext2DLike (không phụ thuộc DOM).',
            definition: 'Chọn tab "Canvas" trong JsLiveRunner để xem kết quả vẽ thực tế bằng CanvasDriver trên thẻ <canvas>.',
            modules: [{ name: 'fastappliedchemistry/canvas', purpose: 'Subpath ./canvas' }],
            relatedApis: [{ name: 'CanvasDriver', targetId: 'fac-canvas-driver', note: 'Lớp driver Canvas' }],
            syntax: {
              signature: 'renderCanvas(scene: SceneIR, ctx: CanvasContext2DLike, options?: CanvasRenderOptions): void',
              parameters: [
                { name: 'scene', type: 'SceneIR', required: true, description: 'SceneIR nguồn.' },
                { name: 'ctx', type: 'CanvasContext2DLike', required: true, description: 'Ngữ cảnh vẽ 2D tương thích.' },
                { name: 'options', type: 'CanvasRenderOptions', required: false, description: 'pixelRatio, visibleLayers, includeBackground.' },
              ],
              returnType: 'void',
            },
            preferredTab: 'canvas',
            exampleCode: `import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';
import { buildDistillationColumnScene } from 'fastappliedchemistry/ir';
import { renderCanvas } from 'fastappliedchemistry/canvas';
const dist = simulateFractionalDistillation(createCrudeOilFeed('c1', { name: 'Dầu thô Rạng Đông', apiGravity: 37.5, sulfurPct: 0.05, massTonnes: 800 }));
const scene = buildDistillationColumnScene(dist, { theme: 'blueprint-cad' });
return { driverAvailable: typeof renderCanvas === 'function', scene };`,
          },
          {
            id: 'fac-canvas-driver',
            groupId: 'graphics-render',
            name: 'CanvasDriver',
            title: 'Lớp trình kết xuất Canvas 2D (CanvasDriver)',
            kind: 'driver',
            subpath: './canvas',
            summary: 'Đóng gói renderCanvas với cấu hình DPR và bộ lọc lớp mặc định cho trình duyệt và OffscreenCanvas.',
            definition: 'Dùng trực tiếp trong tab Canvas của JSAtlas và Remotion-Studio.',
            modules: [{ name: 'fastappliedchemistry/canvas', purpose: 'Subpath ./canvas' }],
            relatedApis: [{ name: 'renderCanvas', targetId: 'fac-render-canvas', note: 'Hàm vẽ trực tiếp' }],
            syntax: {
              signature: 'new CanvasDriver(options?: CanvasRenderOptions).render(scene: SceneIR, ctx: CanvasContext2DLike): void',
              parameters: [{ name: 'options', type: 'CanvasRenderOptions', required: false, description: 'Cấu hình vẽ mặc định.' }],
              returnType: 'CanvasDriver',
            },
            preferredTab: 'canvas',
            exampleCode: `import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { CanvasDriver } from 'fastappliedchemistry/canvas';
const driver = new CanvasDriver({ includeBackground: true });
const cft = analyzeComplexCFT(createCoordinationComplex('co_f6', { formula: '[CoF6]3-', centralMetal: 'Co', oxidationState: 3, dElectrons: 6, ligand: 'F-', ligandFieldStrength: 'weak', coordinationNumber: 6, deltaSplittingCm1: 13000 }));
const scene = buildCrystalFieldScene(cft, { theme: 'obsidian-glass' });
return { driverKind: driver.kind, scene };`,
          },
        ],
      },
      {
        id: 'graphics-tables-exports',
        name: 'Bảng dữ liệu & Xuất CSV (graphics-tables-exports)',
        description: 'Khởi tạo bảng chuẩn hóa DataTable và xuất sang định dạng CSV RFC-4180.',
        items: [
          {
            id: 'fac-create-table',
            groupId: 'graphics-tables-exports',
            name: 'createDataTable',
            title: 'Khởi tạo bảng dữ liệu bất biến (DataTable)',
            kind: 'function',
            subpath: './serialization',
            summary: 'Đóng gói cột (key, label, unit, align) và các hàng dữ liệu vào cấu trúc DataTable đã deepFreeze.',
            definition: 'Hiển thị trực tiếp trên tab "Bảng" của JSAtlas và xuất được ra CSV.',
            modules: [{ name: 'fastappliedchemistry/serialization', purpose: 'Subpath ./serialization' }],
            relatedApis: [{ name: 'toCsv', targetId: 'fac-to-csv', note: 'Xuất bảng ra CSV' }],
            syntax: {
              signature: 'createDataTable(title: string, columns: readonly DataTableColumn[], rows: readonly Row[]): DataTable',
              parameters: [
                { name: 'title', type: 'string', required: true, description: 'Tiêu đề bảng.' },
                { name: 'columns', type: 'readonly DataTableColumn[]', required: true, description: 'Định nghĩa cột.' },
                { name: 'rows', type: 'readonly Record<string, Primitive>[]', required: true, description: 'Danh sách dòng dữ liệu.' },
              ],
              returnType: 'DataTable',
            },
            preferredTab: 'table',
            exampleCode: `import { createDataTable } from 'fastappliedchemistry/serialization';
return createDataTable('So sánh 3 quá trình chế biến dầu mỏ', [
  { key: 'process', label: 'Quá trình' },
  { key: 'temp', label: 'Nhiệt độ', unit: '°C', align: 'right' },
  { key: 'catalyst', label: 'Xúc tác' },
  { key: 'goal', label: 'Mục tiêu chính' },
], [
  { process: 'Cracking xúc tác (FCC)', temp: 500, catalyst: 'Zeolite', goal: 'Tăng hiệu suất xăng từ dầu nặng' },
  { process: 'Reforming xúc tác', temp: 490, catalyst: 'Pt–Re / Al₂O₃', goal: 'Tăng chỉ số octane (RON) & arene' },
  { process: 'Khử lưu huỳnh (HDS)', temp: 360, catalyst: 'Co–Mo / Al₂O₃', goal: 'Loại bỏ S thành H₂S đạt chuẩn Euro 5' },
]);`,
          },
          {
            id: 'fac-to-csv',
            groupId: 'graphics-tables-exports',
            name: 'toCsv',
            title: 'Xuất DataTable sang chuỗi CSV chuẩn RFC-4180',
            kind: 'function',
            subpath: './serialization',
            summary: 'Chuyển đổi bảng DataTable sang chuỗi CSV có escape dấu phẩy, ngoặc kép và đơn vị ở tiêu đề cột.',
            definition: 'Giúp giáo viên và học sinh xuất số liệu chuẩn độ hoặc phối trộn phân bón sang Excel/Sheets.',
            modules: [{ name: 'fastappliedchemistry/serialization', purpose: 'Subpath ./serialization' }],
            relatedApis: [{ name: 'createDataTable', targetId: 'fac-create-table', note: 'Tạo DataTable nguồn' }],
            syntax: {
              signature: 'toCsv(table: DataTable): string',
              parameters: [{ name: 'table', type: 'DataTable', required: true, description: 'Đối tượng DataTable hợp lệ.' }],
              returnType: 'string',
            },
            preferredTab: 'json',
            exampleCode: `import { createDataTable, toCsv } from 'fastappliedchemistry/serialization';
const table = createDataTable('Độ dinh dưỡng phân đạm', [
  { key: 'name', label: 'Loại phân' },
  { key: 'n', label: 'Hàm lượng N', unit: '%' },
], [
  { name: 'Urea (NH2)2CO', n: 46.0 },
  { name: 'NH4NO3', n: 34.0 },
  { name: '(NH4)2SO4', n: 21.0 },
]);
return { csv: toCsv(table), table };`,
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TRỤ CỘT 6: Lỗi, Kiểm định & Chẩn đoán (errors-serialization)
  // ==========================================================================
  {
    id: 'pillar-6-errors-serialization',
    scope: 'public',
    name: '6. Lỗi, Kiểm định & Chẩn đoán',
    description: 'Hệ thống 12 mã ErrorCode chuẩn hóa, lớp lỗi FastAppliedChemistryError và tuần tự hóa JSON bảo toàn BigInt/số đặc biệt.',
    groups: [
      {
        id: 'errors-serialization',
        name: 'Mã lỗi chuẩn & Tuần tự hóa JSON (errors-serialization)',
        description: 'Xử lý ngoại lệ fail-fast và chuyển đổi JSON hai chiều không mất kiểu BigInt / NaN / Infinity.',
        items: [
          {
            id: 'fac-error-codes',
            groupId: 'errors-serialization',
            name: 'FASTAPPLIEDCHEMISTRY_ERROR_CODES',
            title: 'Danh sách 12 mã lỗi chuẩn (ErrorCode)',
            kind: 'const',
            subpath: './errors',
            summary: 'Đủ 12 mã chuẩn: INVALID_OPTION, INVALID_ID, MISSING_FIELD, NOT_FOUND, DUPLICATE_ID, WRONG_KIND, INVALID_INPUT, PARSE_ERROR, COMPUTATION_FAILED, LIMIT_EXCEEDED, ABORTED, IO_ERROR.',
            definition: 'Thống nhất trên toàn bộ hệ sinh thái js-compute-packages.',
            modules: [{ name: 'fastappliedchemistry/errors', purpose: 'Subpath ./errors' }],
            relatedApis: [{ name: 'FastAppliedChemistryError', targetId: 'fac-error-class', note: 'Lớp lỗi chuẩn' }],
            syntax: { signature: 'const FASTAPPLIEDCHEMISTRY_ERROR_CODES: readonly ErrorCode[]', parameters: [] },
            preferredTab: 'json',
            exampleCode: `import { FASTAPPLIEDCHEMISTRY_ERROR_CODES } from 'fastappliedchemistry/errors';
return { count: FASTAPPLIEDCHEMISTRY_ERROR_CODES.length, codes: FASTAPPLIEDCHEMISTRY_ERROR_CODES };`,
          },
          {
            id: 'fac-error-class',
            groupId: 'errors-serialization',
            name: 'FastAppliedChemistryError',
            title: 'Lớp ngoại lệ chuẩn FastAppliedChemistryError',
            kind: 'class',
            subpath: './errors',
            summary: 'Kế thừa Error với các thuộc tính bất biến code, operation, details và thông điệp định dạng [CODE] operation: message.',
            definition: 'Dùng cho mọi lỗi kiểm định đầu vào và tính toán fail-fast.',
            modules: [{ name: 'fastappliedchemistry/errors', purpose: 'Subpath ./errors' }],
            relatedApis: [{ name: 'isFastAppliedChemistryError', targetId: 'fac-is-error', note: 'Type guard nhận diện lỗi' }],
            syntax: {
              signature: 'new FastAppliedChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)',
              parameters: [
                { name: 'code', type: 'ErrorCode', required: true, description: 'Một trong 12 ErrorCode chuẩn.' },
                { name: 'operation', type: 'string', required: true, description: 'Tên hàm xảy ra lỗi.' },
                { name: 'message', type: 'string', required: true, description: 'Mô tả nguyên nhân dễ hiểu.' },
              ],
              returnType: 'FastAppliedChemistryError',
            },
            preferredTab: 'metrics',
            exampleCode: `import { FastAppliedChemistryError, isFastAppliedChemistryError } from 'fastappliedchemistry/errors';
const err = new FastAppliedChemistryError('INVALID_INPUT', 'analyzeFireTriangle', 'Nồng độ O2 vượt ngoài [0, 100].', { field: 'oxygenPct', received: 120 });
return { name: err.name, code: err.code, message: err.message, isTyped: isFastAppliedChemistryError(err) };`,
          },
          {
            id: 'fac-create-error',
            groupId: 'errors-serialization',
            name: 'createError',
            title: 'Hàm tiện ích khởi tạo FastAppliedChemistryError',
            kind: 'function',
            subpath: './errors',
            summary: 'Tạo thực thể FastAppliedChemistryError theo phong cách functional không cần toán tử new.',
            definition: 'Phù hợp với pipeline xử lý lỗi thuần hàm.',
            modules: [{ name: 'fastappliedchemistry/errors', purpose: 'Subpath ./errors' }],
            relatedApis: [{ name: 'FastAppliedChemistryError', targetId: 'fac-error-class', note: 'Lớp lỗi gốc' }],
            syntax: {
              signature: 'createError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails): FastAppliedChemistryError',
              parameters: [
                { name: 'code', type: 'ErrorCode', required: true, description: 'Mã lỗi chuẩn.' },
                { name: 'operation', type: 'string', required: true, description: 'Tên thao tác.' },
                { name: 'message', type: 'string', required: true, description: 'Thông điệp lỗi.' },
              ],
              returnType: 'FastAppliedChemistryError',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createError } from 'fastappliedchemistry/errors';
const e = createError('PARSE_ERROR', 'parseChemicalFormula', 'Thiếu dấu ngoặc đóng trong Ca(OH2.');
return { code: e.code, operation: e.operation, message: e.message };`,
          },
          {
            id: 'fac-is-error',
            groupId: 'errors-serialization',
            name: 'isFastAppliedChemistryError',
            title: 'Type guard nhận diện FastAppliedChemistryError',
            kind: 'function',
            subpath: './errors',
            summary: 'Kiểm tra ngoại lệ bắt được trong khối catch có phải FastAppliedChemistryError hay không.',
            definition: 'Giúp tách biệt lỗi nghiệp vụ hóa học có mã code khỏi lỗi hệ thống ngoài ý muốn.',
            modules: [{ name: 'fastappliedchemistry/errors', purpose: 'Subpath ./errors' }],
            relatedApis: [{ name: 'isFastAppliedChemistryErrorCode', targetId: 'fac-is-error-code', note: 'Kiểm tra mã lỗi' }],
            syntax: {
              signature: 'isFastAppliedChemistryError(value: unknown): value is FastAppliedChemistryError',
              parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Đối tượng lỗi cần kiểm tra.' }],
              returnType: 'boolean',
            },
            preferredTab: 'metrics',
            exampleCode: `import { balanceChemicalEquation } from 'fastappliedchemistry';
import { isFastAppliedChemistryError } from 'fastappliedchemistry/errors';
let caught = null;
try {
  balanceChemicalEquation('H2 + O2');
} catch (err) {
  if (isFastAppliedChemistryError(err)) {
    caught = { code: err.code, operation: err.operation, message: err.message };
  }
}
return { detectedCorrectly: caught !== null, caught };`,
          },
          {
            id: 'fac-is-error-code',
            groupId: 'errors-serialization',
            name: 'isFastAppliedChemistryErrorCode',
            title: 'Type guard kiểm tra mã ErrorCode hợp lệ',
            kind: 'function',
            subpath: './errors',
            summary: 'Xác minh một chuỗi bất kỳ có nằm trong 12 ErrorCode tiêu chuẩn hay không.',
            definition: 'Hữu ích khi kiểm định payload lỗi nhận từ Web Worker hoặc JSON.',
            modules: [{ name: 'fastappliedchemistry/errors', purpose: 'Subpath ./errors' }],
            relatedApis: [{ name: 'FASTAPPLIEDCHEMISTRY_ERROR_CODES', targetId: 'fac-error-codes', note: 'Danh sách 12 mã lỗi' }],
            syntax: {
              signature: 'isFastAppliedChemistryErrorCode(value: unknown): value is ErrorCode',
              parameters: [{ name: 'value', type: 'unknown', required: true, description: 'Giá trị cần kiểm tra.' }],
              returnType: 'boolean',
            },
            preferredTab: 'metrics',
            exampleCode: `import { isFastAppliedChemistryErrorCode } from 'fastappliedchemistry/errors';
return {
  validCode: isFastAppliedChemistryErrorCode('COMPUTATION_FAILED'),
  invalidCode: isFastAppliedChemistryErrorCode('SOMETHING_ELSE'),
};`,
          },
          {
            id: 'fac-encode-json',
            groupId: 'errors-serialization',
            name: 'encodeJson',
            title: 'Tuần tự hóa dữ liệu sang JSON Envelope v2.0',
            kind: 'function',
            subpath: './serialization',
            summary: 'Bọc dữ liệu trong { schemaVersion: "2.0", package: "fastappliedchemistry", data }, bảo toàn BigInt, NaN và Infinity.',
            definition: 'Cho phép lưu trữ và truyền kết quả cân bằng phương trình BigRat qua mạng hoặc localStorage.',
            modules: [{ name: 'fastappliedchemistry/serialization', purpose: 'Subpath ./serialization' }],
            relatedApis: [{ name: 'decodeJson', targetId: 'fac-decode-json', note: 'Giải mã khôi phục kiểu gốc' }],
            syntax: {
              signature: 'encodeJson(target: unknown, pretty?: boolean): string',
              parameters: [
                { name: 'target', type: 'unknown', required: true, description: 'Dữ liệu cần tuần tự hóa.' },
                { name: 'pretty', type: 'boolean', required: false, description: 'Định dạng thụt lề dễ đọc (mặc định true).' },
              ],
              returnType: 'string',
            },
            preferredTab: 'json',
            exampleCode: `import { balanceChemicalEquation } from 'fastappliedchemistry';
import { encodeJson } from 'fastappliedchemistry/serialization';
const bal = balanceChemicalEquation('Fe + Cl2 -> FeCl3');
const json = encodeJson({ balanced: bal.balanced, rat: bal.coefficientsRat, inf: Number.POSITIVE_INFINITY });
return { length: json.length, preview: JSON.parse(json) };`,
          },
          {
            id: 'fac-decode-json',
            groupId: 'errors-serialization',
            name: 'decodeJson',
            title: 'Giải mã JSON Envelope khôi phục BigInt & số đặc biệt',
            kind: 'function',
            subpath: './serialization',
            summary: 'Kiểm định schemaVersion và package, khôi phục nguyên vẹn kiểu bigint, NaN, Infinity/-Infinity rồi deepFreeze.',
            definition: 'Đảm bảo vòng lặp encodeJson → decodeJson không thất thoát kiểu dữ liệu.',
            modules: [{ name: 'fastappliedchemistry/serialization', purpose: 'Subpath ./serialization' }],
            relatedApis: [{ name: 'encodeJson', targetId: 'fac-encode-json', note: 'Tuần tự hóa dữ liệu' }],
            syntax: {
              signature: 'decodeJson<T = unknown>(json: string): Readonly<T>',
              parameters: [{ name: 'json', type: 'string', required: true, description: 'Chuỗi JSON sinh bởi encodeJson.' }],
              returnType: 'Readonly<T>',
            },
            preferredTab: 'metrics',
            exampleCode: `import { encodeJson, decodeJson } from 'fastappliedchemistry/serialization';
const encoded = encodeJson({ ratio: { num: 5n, den: 8n }, special: Number.POSITIVE_INFINITY });
const restored = decodeJson(encoded);
return {
  numType: typeof restored.ratio.num,
  numValue: restored.ratio.num,
  denValue: restored.ratio.den,
  isInfinity: restored.special === Number.POSITIVE_INFINITY,
  isFrozen: Object.isFrozen(restored),
};`,
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TRỤ CỘT 7: Hợp đồng TypeScript (types-options, types-models-results, types-graphics-theme)
  // ==========================================================================
  {
    id: 'pillar-7-types',
    scope: 'internal',
    name: '7. Hợp đồng TypeScript',
    description: 'Toàn bộ interface/type bất biến xuất từ subpath ./types phục vụ kiểm tra kiểu nghiêm ngặt (strict, exactOptionalPropertyTypes).',
    groups: [
      {
        id: 'types-options',
        name: 'Cấu hình & Kiểu số học lõi (types-options)',
        description: 'GlobalSetupOptions, FastAppliedChemistryContext, MathValue và BigRat.',
        items: [
          {
            id: 'fac-type-global-options',
            groupId: 'types-options',
            name: 'GlobalSetupOptions',
            title: 'Hợp đồng kiểu GlobalSetupOptions & Context',
            kind: 'type',
            subpath: './types',
            summary: 'Định nghĩa cấu trúc tùy chọn locale, theme, tolerance, seed, angleUnit và precision.',
            definition: 'Đảm bảo tất cả thuộc tính tùy chọn tuân thủ exactOptionalPropertyTypes.',
            modules: [{ name: 'fastappliedchemistry/types', purpose: 'Subpath ./types' }],
            relatedApis: [{ name: 'createContext', targetId: 'fac-create-context', note: 'Hàm tiêu thụ GlobalSetupOptions' }],
            syntax: {
              signature: 'interface GlobalSetupOptions { readonly locale?: "vi" | "en"; readonly theme?: ThemeId; readonly tolerance?: number; readonly seed?: number | null; readonly angleUnit?: "deg" | "rad"; readonly precision?: number; }',
              parameters: [],
            },
            preferredTab: 'json',
            exampleCode: `import { createContext } from 'fastappliedchemistry';
const ctx = createContext({ locale: 'vi', theme: 'ams-classic', precision: 3, tolerance: 1e-7 });
return { contract: 'GlobalSetupOptions -> FastAppliedChemistryContext', sample: ctx };`,
          },
          {
            id: 'fac-type-mathvalue-bigrat',
            groupId: 'types-options',
            name: 'MathValue & BigRat',
            title: 'Hợp đồng kiểu giá trị khoa học MathValue & số hữu tỷ BigRat',
            kind: 'type',
            subpath: './types',
            summary: 'MathValue chuẩn hóa hiển thị số kèm đơn vị; BigRat biểu diễn phân số chính xác tuyệt đối bằng bigint.',
            definition: 'Dùng xuyên suốt trong kết quả tính toán nhiệt cháy, độ dinh dưỡng, CFSE và cân bằng phương trình.',
            modules: [{ name: 'fastappliedchemistry/types', purpose: 'Subpath ./types' }],
            relatedApis: [{ name: 'balanceChemicalEquation', targetId: 'fac-balance-equation', note: 'Trả mảng BigRat' }],
            syntax: {
              signature: 'interface MathValue { readonly value: number | null; readonly exact?: string; readonly display: string } | interface BigRat { readonly num: bigint; readonly den: bigint }',
              parameters: [],
            },
            preferredTab: 'json',
            exampleCode: `import { balanceChemicalEquation, computeMolecularMass } from 'fastappliedchemistry';
const mass = computeMolecularMass('C2H5OH');
const bal = balanceChemicalEquation('C2H5OH + O2 -> CO2 + H2O');
return { mathValueSample: mass.averageMass, bigRatSample: bal.coefficientsRat };`,
          },
        ],
      },
      {
        id: 'types-models-results',
        name: 'Thực thể & Kết quả chuyên ngành (types-models-results)',
        description: 'CombustibleFuel, Fertilizer, CrudeOilFeed, OrganicSubstrate, CoordinationComplex, TitrationExperiment.',
        items: [
          {
            id: 'fac-type-entities',
            groupId: 'types-models-results',
            name: 'DomainEntities (BaseEntity<K>)',
            title: 'Hợp đồng BaseEntity<K> cho 7 thực thể Hóa học Ứng dụng',
            kind: 'type',
            subpath: './types',
            summary: 'Mọi thực thể kế thừa BaseEntity<K> với kind phân biệt, id khớp chuẩn Identifier và bất biến sâu.',
            definition: 'Gồm CombustibleFuel, Fertilizer, CrudeOilFeed, OrganicSubstrate, CoordinationComplex, TitrationExperiment và MoleculeGraph.',
            modules: [{ name: 'fastappliedchemistry/types', purpose: 'Subpath ./types' }],
            relatedApis: [{ name: 'FUEL_PRESETS', targetId: 'fac-fuel-presets', note: 'Ví dụ CombustibleFuel' }],
            syntax: {
              signature: 'interface BaseEntity<K extends string> { readonly kind: K; readonly id: Identifier; readonly meta?: Readonly<Record<string, unknown>> }',
              parameters: [],
            },
            preferredTab: 'json',
            exampleCode: `import { FUEL_PRESETS, FERTILIZER_PRESETS } from 'fastappliedchemistry';
return {
  fuelKind: FUEL_PRESETS.methane.kind,
  fuelId: FUEL_PRESETS.methane.id,
  fertKind: FERTILIZER_PRESETS.urea.kind,
  fertId: FERTILIZER_PRESETS.urea.id,
};`,
          },
        ],
      },
      {
        id: 'types-graphics-theme',
        name: 'Hợp đồng Đồ họa, Theme & Bảng (types-graphics-theme)',
        description: 'SceneIR, SceneLayer, ScenePrimitive, ThemeSpec, ErrorCode và DataTable.',
        items: [
          {
            id: 'fac-type-scene-ir',
            groupId: 'types-graphics-theme',
            name: 'SceneIR & ThemeSpec',
            title: 'Hợp đồng đồ họa trung gian SceneIR và ThemeSpec',
            kind: 'type',
            subpath: './types',
            summary: 'Chuẩn hóa trao đổi đồ họa giữa lõi tính toán và các trình kết xuất SVG, Canvas, Slidekit, Remotion, MDX-Book.',
            definition: 'Gồm version "2.0", package "fastappliedchemistry", viewport, layers đa tầng và latexLabels.',
            modules: [{ name: 'fastappliedchemistry/types', purpose: 'Subpath ./types' }],
            relatedApis: [{ name: 'buildScene', targetId: 'fac-build-scene', note: 'Hàm sinh SceneIR' }],
            syntax: {
              signature: 'interface SceneIR { readonly kind: "scene-ir"; readonly version: "2.0"; readonly package: "fastappliedchemistry"; readonly width: number; readonly height: number; readonly theme: ThemeId; readonly viewport: Viewport2D; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly SceneLatexLabel[]; }',
              parameters: [],
            },
            preferredTab: 'svg',
            exampleCode: `import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const scene = buildEsterApparatusScene({ theme: 'swiss-editorial' });
return { kind: scene.kind, version: scene.version, package: scene.package, layers: scene.layers.length, scene, svg: renderSvg(scene) };`,
          },
        ],
      },
    ],
  },
];

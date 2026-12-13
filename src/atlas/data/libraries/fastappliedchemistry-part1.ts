import type { JsMajorGroup } from '../../types/atlas';

export const PILLARS_1_TO_3: readonly JsMajorGroup[] = [
  // ==========================================================================
  // TRỤ CỘT 1: Cấu hình, Phiên bản & Ngữ cảnh (config-context)
  // ==========================================================================
  {
    id: 'pillar-1-config-context',
    scope: 'public',
    name: '1. Cấu hình, Phiên bản & Ngữ cảnh',
    description: 'Quản lý phiên bản semver, thiết lập toàn cục và ngữ cảnh bất biến FastAppliedChemistryContext.',
    groups: [
      {
        id: 'config-context',
        name: 'Phiên bản & Ngữ cảnh (config-context)',
        description: 'Hằng số phiên bản, kiểm tra tương thích và khởi tạo ngữ cảnh thuần hàm.',
        items: [
          {
            id: 'fac-version',
            groupId: 'config-context',
            name: 'VERSION',
            title: 'Hằng số phiên bản thư viện',
            kind: 'const',
            subpath: '.',
            summary: 'Chuỗi phiên bản semver chuẩn của gói fastappliedchemistry ("2.0.0").',
            definition: 'Trả về phiên bản hiện hành của gói tính toán thuần fastappliedchemistry.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'VERSION_DATE', targetId: 'fac-version-date', note: 'Ngày phát hành phiên bản' }, { name: 'requireVersion', targetId: 'fac-require-version', note: 'Kiểm tra phiên bản tối thiểu' }],
            syntax: { signature: 'const VERSION: "2.0.0"', parameters: [], returnType: '"2.0.0"' },
            preferredTab: 'metrics',
            exampleCode: `import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { package: 'fastappliedchemistry', VERSION, VERSION_DATE };`,
            exampleCaption: 'Đọc hằng số VERSION và VERSION_DATE.',
          },
          {
            id: 'fac-version-date',
            groupId: 'config-context',
            name: 'VERSION_DATE',
            title: 'Ngày phát hành phiên bản',
            kind: 'const',
            subpath: '.',
            summary: 'Chuỗi ngày phát hành theo định dạng ISO YYYY-MM-DD.',
            definition: 'Hằng số bất biến ghi nhận ngày phát hành của bản dựng fastappliedchemistry hiện tại.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'VERSION', targetId: 'fac-version', note: 'Số phiên bản semver' }],
            syntax: { signature: 'const VERSION_DATE: string', parameters: [], returnType: 'string' },
            preferredTab: 'metrics',
            exampleCode: `import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { VERSION, VERSION_DATE, formatValid: /^\\d{4}-\\d{2}-\\d{2}$/.test(VERSION_DATE) };`,
          },
          {
            id: 'fac-require-version',
            groupId: 'config-context',
            name: 'requireVersion',
            title: 'Kiểm tra yêu cầu phiên bản tối thiểu',
            kind: 'function',
            subpath: '.',
            summary: 'Xác minh gói hiện tại đáp ứng phiên bản tối thiểu minVersion, ngược lại ném FastAppliedChemistryError.',
            definition: 'Hàm bảo vệ phiên bản (fail-fast) dành cho Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'VERSION', targetId: 'fac-version', note: 'Phiên bản hiện hành' }],
            syntax: {
              signature: 'requireVersion(minVersion: string): true',
              parameters: [{ name: 'minVersion', type: 'string', required: true, description: 'Chuỗi semver dạng MAJOR.MINOR.PATCH (ví dụ "2.0.0").' }],
              returnType: 'true',
            },
            preferredTab: 'metrics',
            exampleCode: `import { requireVersion, VERSION } from 'fastappliedchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, required: '2.0.0', compatible };`,
          },
          {
            id: 'fac-configure-global',
            groupId: 'config-context',
            name: 'configureGlobal',
            title: 'Cập nhật thiết lập mặc định toàn cục',
            kind: 'function',
            subpath: '.',
            summary: 'Cấu hình locale, theme, độ chính xác số học và tolerance mặc định cho ngữ cảnh mới.',
            definition: 'Trả về bản sao bất biến (deepFreeze) của thiết lập toàn cục sau khi kiểm định chặt khóa hợp lệ.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'getGlobalSetup', targetId: 'fac-get-global-setup', note: 'Đọc thiết lập hiện tại' }],
            syntax: {
              signature: 'configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>',
              parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: true, description: 'Đối tượng cấu hình gồm locale, theme, tolerance, seed, angleUnit, precision.' }],
              returnType: 'Readonly<GlobalSetup>',
            },
            preferredTab: 'json',
            exampleCode: `import { configureGlobal } from 'fastappliedchemistry';\nconst updated = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 3 });\nreturn updated;`,
          },
          {
            id: 'fac-get-global-setup',
            groupId: 'config-context',
            name: 'getGlobalSetup',
            title: 'Đọc thiết lập toàn cục hiện hành',
            kind: 'function',
            subpath: '.',
            summary: 'Trả về đối tượng thiết lập toàn cục đang có hiệu lực ở trạng thái bất biến.',
            definition: 'Cho phép kiểm tra theme, locale, tolerance và precision đang được áp dụng.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'configureGlobal', targetId: 'fac-configure-global', note: 'Thay đổi thiết lập toàn cục' }],
            syntax: { signature: 'getGlobalSetup(): Readonly<GlobalSetup>', parameters: [], returnType: 'Readonly<GlobalSetup>' },
            preferredTab: 'metrics',
            exampleCode: `import { getGlobalSetup } from 'fastappliedchemistry';\nconst setup = getGlobalSetup();\nreturn { ...setup, isFrozen: Object.isFrozen(setup) };`,
          },
          {
            id: 'fac-create-context',
            groupId: 'config-context',
            name: 'createContext',
            title: 'Khởi tạo ngữ cảnh tính toán cục bộ',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo FastAppliedChemistryContext bất biến tách biệt với trạng thái toàn cục.',
            definition: 'Mọi cấu hình cục bộ (theme, precision, locale, tolerance) đi qua context để bảo toàn tính thuần hàm.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'defaultContext', targetId: 'fac-default-context', note: 'Ngữ cảnh mặc định' }],
            syntax: {
              signature: 'createContext(options?: GlobalSetupOptions): FastAppliedChemistryContext',
              parameters: [{ name: 'options', type: 'GlobalSetupOptions', required: false, description: 'Tùy chọn ghi đè từng trường trên thiết lập mặc định.' }],
              returnType: 'FastAppliedChemistryContext',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ theme: 'blueprint-cad', precision: 4, locale: 'vi' });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };`,
          },
          {
            id: 'fac-default-context',
            groupId: 'config-context',
            name: 'defaultContext',
            title: 'Ngữ cảnh tính toán mặc định',
            kind: 'const',
            subpath: '.',
            summary: 'Thực thể FastAppliedChemistryContext mặc định đã được deepFreeze sẵn sàng sử dụng.',
            definition: 'Dùng làm ngữ cảnh chuẩn cho các phép tính không truyền tùy chọn riêng.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'createContext', targetId: 'fac-create-context', note: 'Tạo ngữ cảnh tùy biến' }],
            syntax: { signature: 'const defaultContext: FastAppliedChemistryContext', parameters: [], returnType: 'FastAppliedChemistryContext' },
            preferredTab: 'metrics',
            exampleCode: `import { defaultContext } from 'fastappliedchemistry';\nreturn defaultContext;`,
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TRỤ CỘT 2: Khởi tạo & Biến đổi Dữ liệu (data-create, data-special, data-transform)
  // ==========================================================================
  {
    id: 'pillar-2-data-entities',
    scope: 'public',
    name: '2. Khởi tạo & Biến đổi Dữ liệu',
    description: 'Các hàm factory khởi tạo thực thể hóa học bất biến (deepFreeze), bộ preset chuẩn SGK và bộ phân tích công thức.',
    groups: [
      {
        id: 'data-create',
        name: 'Khởi tạo thực thể chuyên ngành (data-create)',
        description: 'Tạo thực thể nhiên liệu, phân bón, dầu thô, cơ chất hữu cơ, phức chất, chuẩn độ và đồ thị phân tử.',
        items: [
          {
            id: 'fac-create-fuel',
            groupId: 'data-create',
            name: 'createCombustibleFuel',
            title: 'Khởi tạo thực thể chất cháy (CombustibleFuel)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo thực thể chất cháy bất biến với thông số LEL, UEL, điểm chớp cháy, nhiệt tự bốc cháy và ΔH cháy.',
            definition: 'Kiểm định chặt chẽ định danh ID, UEL ≥ LEL và đóng băng sâu bằng deepFreeze.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeFireTriangle', targetId: 'fac-analyze-fire-triangle', note: 'Phân tích tam giác cháy nổ' }],
            syntax: {
              signature: 'createCombustibleFuel(id: Identifier, options: CreateCombustibleFuelOptions): CombustibleFuel',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh hợp lệ /^[A-Za-z][A-Za-z0-9_-]*$/.' },
                { name: 'options', type: 'CreateCombustibleFuelOptions', required: true, description: 'Thông số hóa lý, dải LEL–UEL, nhiệt cháy.' },
              ],
              returnType: 'CombustibleFuel',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createCombustibleFuel } from 'fastappliedchemistry';
const acetone = createCombustibleFuel('acetone_01', {
  name: 'Acetone (Propanone)',
  formula: 'C3H6O',
  state: 'liquid',
  fireClass: 'B',
  molarMass: 58.08,
  lelPct: 2.5,
  uelPct: 12.8,
  flashPointC: -20,
  autoIgnitionC: 465,
  enthalpyCombustionKJ: -1790,
  carbonAtoms: 3,
  hydrogenAtoms: 6,
  oxygenAtoms: 1,
});
return acetone;`,
          },
          {
            id: 'fac-create-fertilizer',
            groupId: 'data-create',
            name: 'createFertilizer',
            title: 'Khởi tạo thực thể phân bón (Fertilizer)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo thực thể phân bón với thành phần %N, %P₂O₅, %K₂O, bản chất pH và cờ ion tương kỵ.',
            definition: 'Tự động nhận diện nhóm NH₄⁺, NO₃⁻, H₂PO₄⁻ và kiềm/vôi từ công thức hóa học nếu không truyền tường minh.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeFertilizerNutrition', targetId: 'fac-compute-fert-nutrition', note: 'Tính độ dinh dưỡng' }],
            syntax: {
              signature: 'createFertilizer(id: Identifier, options: CreateFertilizerOptions): Fertilizer',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh thực thể phân bón.' },
                { name: 'options', type: 'CreateFertilizerOptions', required: true, description: 'Công thức, độ tinh khiết, %N/%P₂O₅/%K₂O.' },
              ],
              returnType: 'Fertilizer',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createFertilizer } from 'fastappliedchemistry';
const dap = createFertilizer('fert_dap', {
  name: 'Diammonium Phosphate (DAP)',
  chemicalFormula: '(NH4)2HPO4',
  category: 'npk-complex',
  purityPct: 98,
  nPct: 18,
  p2o5Pct: 46,
  k2oPct: 0,
  phNature: 'alkaline',
  containsAmmonium: true,
  containsWaterSolublePhosphate: true,
});
return dap;`,
          },
          {
            id: 'fac-create-crude-oil',
            groupId: 'data-create',
            name: 'createCrudeOilFeed',
            title: 'Khởi tạo nguồn dầu thô (CrudeOilFeed)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo mẫu dầu thô theo chỉ số tỷ trọng API, hàm lượng lưu huỳnh (%S) và khối lượng nạp tháp.',
            definition: 'Dùng làm đầu vào cho simulateFractionalDistillation và buildDistillationColumnScene.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'simulateFractionalDistillation', targetId: 'fac-sim-distillation', note: 'Mô phỏng chưng cất phân đoạn' }],
            syntax: {
              signature: 'createCrudeOilFeed(id: Identifier, options: CreateCrudeOilFeedOptions): CrudeOilFeed',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh mẫu dầu thô.' },
                { name: 'options', type: 'CreateCrudeOilFeedOptions', required: true, description: 'apiGravity (5–65), sulfurPct, massTonnes.' },
              ],
              returnType: 'CrudeOilFeed',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createCrudeOilFeed } from 'fastappliedchemistry';
const bachHo = createCrudeOilFeed('crude_bach_ho', {
  name: 'Dầu thô mỏ Bạch Hổ (Việt Nam)',
  apiGravity: 38.6,
  sulfurPct: 0.04,
  massTonnes: 1000,
});
return bachHo;`,
          },
          {
            id: 'fac-create-organic-substrate',
            groupId: 'data-create',
            name: 'createOrganicSubstrate',
            title: 'Khởi tạo cơ chất hữu cơ (OrganicSubstrate)',
            kind: 'function',
            subpath: '.',
            summary: 'Mô tả cơ chất hữu cơ (alkane, alkene, dẫn xuất halogen, arene, carbonyl) cùng bậc carbon và dung môi.',
            definition: 'Phục vụ phân tích và mô phỏng 8 cơ chế phản ứng hữu cơ chuẩn THPT/HSG.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'simulateOrganicMechanism', targetId: 'fac-sim-mechanism', note: 'Mô phỏng cơ chế phản ứng' }],
            syntax: {
              signature: 'createOrganicSubstrate(id: Identifier, options: CreateOrganicSubstrateOptions): OrganicSubstrate',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh cơ chất.' },
                { name: 'options', type: 'CreateOrganicSubstrateOptions', required: true, description: 'Tên, công thức, bậc C, nhóm chức, nhóm thế/dung môi.' },
              ],
              returnType: 'OrganicSubstrate',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createOrganicSubstrate } from 'fastappliedchemistry';
const tBuBr = createOrganicSubstrate('tbu_br', {
  name: 'tert-Butyl bromide',
  formula: '(CH3)3C-Br',
  degree: 'tertiary',
  functionalGroup: 'haloalkane',
  leavingGroup: 'Br-',
  solvent: 'polar-protic',
});
return tBuBr;`,
          },
          {
            id: 'fac-create-complex',
            groupId: 'data-create',
            name: 'createCoordinationComplex',
            title: 'Khởi tạo phức chất kim loại chuyển tiếp',
            kind: 'function',
            subpath: '.',
            summary: 'Khởi tạo phức chất với ion trung tâm, số electron d, phối tử, độ mạnh trường phối tử và số phối trí.',
            definition: 'Cung cấp dữ liệu chuẩn cho thuyết liên kết hóa trị (VB) và thuyết trường tinh thể (CFT).',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [
              { name: 'analyzeComplexVB', targetId: 'fac-analyze-vb', note: 'Phân tích lai hóa & từ tính VB' },
              { name: 'analyzeComplexCFT', targetId: 'fac-analyze-cft', note: 'Tách mức năng lượng d (CFT)' },
            ],
            syntax: {
              signature: 'createCoordinationComplex(id: Identifier, options: CreateCoordinationComplexOptions): CoordinationComplex',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh phức chất.' },
                { name: 'options', type: 'CreateCoordinationComplexOptions', required: true, description: 'Công thức, kim loại, dElectrons, coordinationNumber (2|4|6), trường phối tử.' },
              ],
              returnType: 'CoordinationComplex',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createCoordinationComplex } from 'fastappliedchemistry';
const complex = createCoordinationComplex('fe_cn6', {
  formula: '[Fe(CN)6]4-',
  centralMetal: 'Fe',
  oxidationState: 2,
  dElectrons: 6,
  ligand: 'CN-',
  ligandFieldStrength: 'strong',
  coordinationNumber: 6,
  deltaSplittingCm1: 33000,
  pairingEnergyCm1: 17600,
});
return complex;`,
          },
          {
            id: 'fac-create-titration',
            groupId: 'data-create',
            name: 'createTitrationExperiment',
            title: 'Khởi tạo cấu hình thí nghiệm chuẩn độ',
            kind: 'function',
            subpath: '.',
            summary: 'Đóng gói thông số bình định mức, nồng độ chất cần chuẩn/chất chuẩn và số liệu các lần lặp thực nghiệm.',
            definition: 'Hỗ trợ chuẩn độ acid mạnh–base mạnh, acid yếu–base mạnh và chuẩn độ oxi hóa–khử Fe²⁺ bằng KMnO₄.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeTitrationCurve', targetId: 'fac-compute-titration', note: 'Tính đường cong chuẩn độ' }],
            syntax: {
              signature: 'createTitrationExperiment(id: Identifier, options: CreateTitrationExperimentOptions): TitrationExperiment',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh thí nghiệm.' },
                { name: 'options', type: 'CreateTitrationExperimentOptions', required: true, description: 'Loại chuẩn độ, thể tích, nồng độ, pKa, trialsMl.' },
              ],
              returnType: 'TitrationExperiment',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createTitrationExperiment } from 'fastappliedchemistry';
const exp = createTitrationExperiment('tit_ch3cooh', {
  kindType: 'weak-acid-strong-base',
  analyteName: 'CH3COOH',
  titrantName: 'NaOH',
  analyteVolumeMl: 25,
  analyteConcentrationM: 0.1,
  titrantConcentrationM: 0.1,
  pKa: 4.76,
  trialsMl: [24.9, 25.05, 25.0],
});
return exp;`,
          },
          {
            id: 'fac-create-mol-graph',
            groupId: 'data-create',
            name: 'createMoleculeGraph',
            title: 'Khởi tạo đồ thị phân tử (MoleculeGraph)',
            kind: 'function',
            subpath: '.',
            summary: 'Tạo biểu diễn đồ thị hóa học gồm danh sách nguyên tử (đỉnh) và liên kết bậc 1/2/3/1.5 (cạnh).',
            definition: 'Dùng cho phân tích topo phân tử, đếm số vòng, bậc đỉnh và chỉ số Wiener.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeMolecularGraph', targetId: 'fac-analyze-mol-graph', note: 'Phân tích đồ thị phân tử' }],
            syntax: {
              signature: 'createMoleculeGraph(id: Identifier, options: CreateMoleculeGraphOptions): MoleculeGraph',
              parameters: [
                { name: 'id', type: 'Identifier', required: true, description: 'Định danh đồ thị phân tử.' },
                { name: 'options', type: 'CreateMoleculeGraphOptions', required: true, description: 'Tên, SMILES tùy chọn, mảng atoms và bonds.' },
              ],
              returnType: 'MoleculeGraph',
            },
            preferredTab: 'json',
            exampleCode: `import { createMoleculeGraph } from 'fastappliedchemistry';
const cyclopropane = createMoleculeGraph('mol_c3h6', {
  name: 'Cyclopropane',
  smiles: 'C1CC1',
  atoms: [
    { index: 0, element: 'C' },
    { index: 1, element: 'C' },
    { index: 2, element: 'C' },
  ],
  bonds: [
    { from: 0, to: 1, order: 1 },
    { from: 1, to: 2, order: 1 },
    { from: 2, to: 0, order: 1 },
  ],
});
return cyclopropane;`,
          },
        ],
      },
      {
        id: 'data-special',
        name: 'Bộ dữ liệu mẫu chuẩn SGK (data-special)',
        description: 'Kho thực thể chất cháy và phân bón phổ biến đã hiệu chuẩn sẵn theo số liệu hóa học chuẩn.',
        items: [
          {
            id: 'fac-fuel-presets',
            groupId: 'data-special',
            name: 'FUEL_PRESETS',
            title: 'Bộ dữ liệu chuẩn 5 nhiên liệu cháy nổ',
            kind: 'const',
            subpath: '.',
            summary: 'Chứa các nhiên liệu chuẩn: methane, gasoline, ethanol, hydrogen và lpg-propane.',
            definition: 'Mỗi preset được deepFreeze sẵn với LEL, UEL, điểm chớp cháy, nhiệt tự bốc cháy và ΔH cháy.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeFireTriangle', targetId: 'fac-analyze-fire-triangle', note: 'Phân tích cháy nổ' }],
            syntax: { signature: 'const FUEL_PRESETS: Readonly<Record<FuelKey, CombustibleFuel>>', parameters: [] },
            preferredTab: 'table',
            exampleCode: `import { FUEL_PRESETS } from 'fastappliedchemistry';
import { createDataTable } from 'fastappliedchemistry/serialization';
const rows = Object.values(FUEL_PRESETS).map((f) => ({
  name: f.name,
  formula: f.formula,
  fireClass: f.fireClass,
  lelPct: f.lelPct,
  uelPct: f.uelPct,
  flashPointC: f.flashPointC,
}));
const table = createDataTable('Danh mục nhiên liệu chuẩn FUEL_PRESETS', [
  { key: 'name', label: 'Nhiên liệu' },
  { key: 'formula', label: 'Công thức' },
  { key: 'fireClass', label: 'Loại cháy' },
  { key: 'lelPct', label: 'LEL', unit: '%' },
  { key: 'uelPct', label: 'UEL', unit: '%' },
  { key: 'flashPointC', label: 'Điểm chớp cháy', unit: '°C' },
], rows);
return { count: rows.length, table };`,
          },
          {
            id: 'fac-fertilizer-presets',
            groupId: 'data-special',
            name: 'FERTILIZER_PRESETS',
            title: 'Bộ dữ liệu chuẩn 11 loại phân bón hóa học',
            kind: 'const',
            subpath: '.',
            summary: 'Đầy đủ phân đạm (urea, NH₄NO₃, SA), phân lân (supe đơn/kép, lân nung chảy), kali (KCl, K₂SO₄), NPK và vôi.',
            definition: 'Dùng trực tiếp cho bài toán phối trộn NPK, tính độ dinh dưỡng và kiểm tra tương kỵ.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'formulateNpkBlend', targetId: 'fac-formulate-npk', note: 'Phối trộn NPK' }],
            syntax: { signature: 'const FERTILIZER_PRESETS: Readonly<Record<FertilizerKey, Fertilizer>>', parameters: [] },
            preferredTab: 'table',
            exampleCode: `import { FERTILIZER_PRESETS } from 'fastappliedchemistry';
import { createDataTable } from 'fastappliedchemistry/serialization';
const rows = Object.values(FERTILIZER_PRESETS).map((f) => ({
  name: f.name,
  formula: f.chemicalFormula,
  nPct: f.nPct,
  p2o5Pct: f.p2o5Pct,
  k2oPct: f.k2oPct,
  phNature: f.phNature,
}));
const table = createDataTable('Danh mục phân bón chuẩn FERTILIZER_PRESETS', [
  { key: 'name', label: 'Loại phân bón' },
  { key: 'formula', label: 'Công thức' },
  { key: 'nPct', label: '%N' },
  { key: 'p2o5Pct', label: '%P₂O₅' },
  { key: 'k2oPct', label: '%K₂O' },
  { key: 'phNature', label: 'Tính pH' },
], rows);
return { count: rows.length, table };`,
          },
        ],
      },
      {
        id: 'data-transform',
        name: 'Phân tích & biến đổi công thức (data-transform)',
        description: 'Phân rã chuỗi công thức hóa học phức tạp (ngoặc lồng nhau, muối ngậm nước) sang bản đồ nguyên tố.',
        items: [
          {
            id: 'fac-parse-formula',
            groupId: 'data-transform',
            name: 'parseChemicalFormula',
            title: 'Phân tích công thức hóa học thành số nguyên tử',
            kind: 'function',
            subpath: '.',
            summary: 'Hỗ trợ dấu ngoặc đơn/vuông lồng nhau và tinh thể ngậm nước (ví dụ CuSO4·5H2O, Fe2(SO4)3).',
            definition: 'Trả về bản đồ số nguyên tử từng nguyên tố ở trạng thái bất biến hoặc ném PARSE_ERROR nếu cú pháp sai.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeMolecularMass', targetId: 'fac-molecular-mass', note: 'Tính phân tử khối' }],
            syntax: {
              signature: 'parseChemicalFormula(formula: string): Readonly<Record<string, number>>',
              parameters: [{ name: 'formula', type: 'string', required: true, description: 'Chuỗi công thức hóa học (ví dụ "Ca(H2PO4)2", "CuSO4.5H2O").' }],
              returnType: 'Readonly<Record<string, number>>',
            },
            preferredTab: 'metrics',
            exampleCode: `import { parseChemicalFormula } from 'fastappliedchemistry';
return {
  'Ca(H2PO4)2': parseChemicalFormula('Ca(H2PO4)2'),
  'CuSO4.5H2O': parseChemicalFormula('CuSO4.5H2O'),
};`,
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // TRỤ CỘT 3: Tính toán, Giải thuật & Kiểm tra (compute-metrics, compute-algorithms, compute-predicates)
  // ==========================================================================
  {
    id: 'pillar-3-compute',
    scope: 'public',
    name: '3. Tính toán, Giải thuật & Kiểm tra',
    description: 'Toàn bộ thuật toán tính toán thuần cho 6 chuyên đề Hóa học Ứng dụng: Cháy nổ, Phân bón, Dầu mỏ, Cơ chế hữu cơ, Phức chất và Thực hành–Hóa tin.',
    groups: [
      {
        id: 'compute-metrics',
        name: 'Tính toán định lượng & chỉ số (compute-metrics)',
        description: 'Năng lượng cháy nổ, độ dinh dưỡng phân bón, chỉ số octane–CO₂, phân tử khối và đường cong chuẩn độ.',
        items: [
          {
            id: 'fac-combustion-explosion',
            groupId: 'compute-metrics',
            name: 'computeCombustionAndExplosion',
            title: 'Tính nhiệt cháy, thể tích không khí & áp suất nổ',
            kind: 'function',
            subpath: '.',
            summary: 'Tính nhiệt tỏa ra (kJ), lượng O₂/không khí cần thiết, áp suất khí cực đại khi nổ kín và chỉ số nổ bụi.',
            definition: 'Mô hình hóa phản ứng cháy tỏa nhiệt và ước lượng áp suất quá áp (overpressure) theo khí lý tưởng đẳng tích.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeFireTriangle', targetId: 'fac-analyze-fire-triangle', note: 'Kiểm tra điều kiện cháy' }],
            syntax: {
              signature: 'computeCombustionAndExplosion(fuel: CombustibleFuel, options: CombustionExplosionOptions): CombustionExplosionResult',
              parameters: [
                { name: 'fuel', type: 'CombustibleFuel', required: true, description: 'Thực thể chất cháy.' },
                { name: 'options', type: 'CombustionExplosionOptions', required: true, description: 'Khối lượng cháy (g), thể tích phòng/buồng kín (L), cỡ hạt bụi (µm).' },
              ],
              returnType: 'CombustionExplosionResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { FUEL_PRESETS, computeCombustionAndExplosion } from 'fastappliedchemistry';
return computeCombustionAndExplosion(FUEL_PRESETS['lpg-propane'], {
  massGrams: 88.2,
  chamberVolumeLiters: 500,
  initialTempC: 25,
  initialPressureAtm: 1.0,
});`,
          },
          {
            id: 'fac-compute-fert-nutrition',
            groupId: 'compute-metrics',
            name: 'computeFertilizerNutrition',
            title: 'Đánh giá độ dinh dưỡng phân bón (%N, %P₂O₅, %K₂O)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính hàm lượng dinh dưỡng thực tế hiệu chỉnh theo độ tinh khiết và xuất nhãn độ dinh dưỡng NPK.',
            definition: 'Áp dụng chuẩn đánh giá phân đạm theo %N, phân lân theo %P₂O₅ và phân kali theo %K₂O.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'formulateNpkBlend', targetId: 'fac-formulate-npk', note: 'Phối trộn phân NPK' }],
            syntax: {
              signature: 'computeFertilizerNutrition(fertilizer: Fertilizer, overridePurityPct?: number): FertilizerNutritionResult',
              parameters: [
                { name: 'fertilizer', type: 'Fertilizer', required: true, description: 'Thực thể phân bón.' },
                { name: 'overridePurityPct', type: 'number', required: false, description: 'Độ tinh khiết thực tế (%) nếu khác mặc định.' },
              ],
              returnType: 'FertilizerNutritionResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { FERTILIZER_PRESETS, computeFertilizerNutrition } from 'fastappliedchemistry';
return computeFertilizerNutrition(FERTILIZER_PRESETS['superphosphate-double'], 72);`,
          },
          {
            id: 'fac-crop-plan',
            groupId: 'compute-metrics',
            name: 'computeCropFertilizerPlan',
            title: 'Tính lượng phân bón theo diện tích & tác động môi trường',
            kind: 'function',
            subpath: '.',
            summary: 'Tính khối lượng từng loại phân bón theo hecta cây trồng kèm đánh giá nguy cơ rửa trôi NO₃⁻ và phú dưỡng.',
            definition: 'Kết hợp giải hệ phối trộn NPK với chỉ số rửa trôi theo lượng mưa và bản chất phân bón.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'formulateNpkBlend', targetId: 'fac-formulate-npk', note: 'Giải hệ phối trộn NPK' }],
            syntax: {
              signature: 'computeCropFertilizerPlan(input: CropFertilizerPlanInput): CropFertilizerPlanResult',
              parameters: [{ name: 'input', type: 'CropFertilizerPlanInput', required: true, description: 'Tên cây, diện tích (ha), nhu cầu N/P₂O₅/K₂O và bộ 3 phân bón.' }],
              returnType: 'CropFertilizerPlanResult',
            },
            preferredTab: 'table',
            exampleCode: `import { FERTILIZER_PRESETS, computeCropFertilizerPlan } from 'fastappliedchemistry';
return computeCropFertilizerPlan({
  cropName: 'Lúa vụ Đông Xuân',
  areaHectares: 3.5,
  targetN_KgPerHa: 110,
  targetP2O5_KgPerHa: 60,
  targetK2O_KgPerHa: 65,
  soilRainfallMmPerYear: 1950,
  fertilizers: [
    FERTILIZER_PRESETS.urea,
    FERTILIZER_PRESETS['superphosphate-single'],
    FERTILIZER_PRESETS['potassium-chloride'],
  ],
});`,
          },
          {
            id: 'fac-octane-biofuel',
            groupId: 'compute-metrics',
            name: 'computeOctaneAndBiofuel',
            title: 'Tính chỉ số Octane (RON), xăng sinh học E5/E10 & phát thải CO₂',
            kind: 'function',
            subpath: '.',
            summary: 'Tính chỉ số octane hỗn hợp (isooctane = 100, heptane = 0, ethanol = 108) và lượng CO₂ sinh ra khi đốt cháy.',
            definition: 'So sánh mức giảm phát thải CO₂ trực tiếp của xăng E5/E10/biodiesel so với xăng khoáng thuần.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeRefiningProcess', targetId: 'fac-refining-process', note: 'Nâng chỉ số octane bằng reforming' }],
            syntax: {
              signature: 'computeOctaneAndBiofuel(components: readonly FuelBlendComponent[], options?: OctaneBiofuelOptions): OctaneBiofuelResult',
              parameters: [
                { name: 'components', type: 'readonly FuelBlendComponent[]', required: true, description: 'Danh sách cấu tử nhiên liệu (tổng volumePct = 100%).' },
                { name: 'options', type: 'OctaneBiofuelOptions', required: false, description: 'Quãng đường (km), tiêu thụ L/100km hoặc thể tích (L).' },
              ],
              returnType: 'OctaneBiofuelResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { computeOctaneAndBiofuel } from 'fastappliedchemistry';
return computeOctaneAndBiofuel(
  [
    { name: 'RON92', volumePct: 90 },
    { name: 'Ethanol', volumePct: 10 },
  ],
  { distanceKm: 250, fuelConsumptionLPer100Km: 6.8 }
);`,
          },
          {
            id: 'fac-complex-equilibrium',
            groupId: 'compute-metrics',
            name: 'computeComplexEquilibrium',
            title: 'Tính cân bằng tạo phức qua hằng số bền β & hiệu ứng Chelate',
            kind: 'function',
            subpath: '.',
            summary: 'Giải cân bằng M + nL ⇌ MLₙ tìm nồng độ ion kim loại tự do [M], pM, % tạo phức và thể tích chuẩn độ EDTA.',
            definition: 'Dùng phương pháp chia đôi chính xác cao trên thang log β (hỗ trợ β tới 10⁶⁰).',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeComplexCFT', targetId: 'fac-analyze-cft', note: 'Trường tinh thể phức chất' }],
            syntax: {
              signature: 'computeComplexEquilibrium(input: ComplexEquilibriumInput): ComplexEquilibriumResult',
              parameters: [{ name: 'input', type: 'ComplexEquilibriumInput', required: true, description: 'Nồng độ kim loại, phối tử, hệ số n, logBeta và cờ chelate.' }],
              returnType: 'ComplexEquilibriumResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { computeComplexEquilibrium } from 'fastappliedchemistry';
return computeComplexEquilibrium({
  metalName: 'Ca2+',
  ligandName: 'EDTA4-',
  metalConcentrationM: 0.01,
  ligandConcentrationM: 0.012,
  stoichiometryN: 1,
  logBeta: 10.69,
  isChelate: true,
  analyteVolumeMl: 50,
});`,
          },
          {
            id: 'fac-molecular-mass',
            groupId: 'compute-metrics',
            name: 'computeMolecularMass',
            title: 'Tính phân tử khối chính xác (Monoisotopic & Average Mass)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính phân tử khối trung bình IUPAC (g/mol), khối lượng đơn đồng vị (Da) và % khối lượng từng nguyên tố.',
            definition: 'Hỗ trợ đầy đủ công thức hữu cơ, phức chất và muối tinh thể ngậm nước.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'parseChemicalFormula', targetId: 'fac-parse-formula', note: 'Phân tích nguyên tố' }],
            syntax: {
              signature: 'computeMolecularMass(formula: string): MolecularMassResult',
              parameters: [{ name: 'formula', type: 'string', required: true, description: 'Công thức hóa học hợp lệ.' }],
              returnType: 'MolecularMassResult',
            },
            preferredTab: 'table',
            exampleCode: `import { computeMolecularMass } from 'fastappliedchemistry';
return computeMolecularMass('CH3COOC2H5');`,
          },
          {
            id: 'fac-compute-titration',
            groupId: 'compute-metrics',
            name: 'computeTitrationCurve',
            title: 'Tính đường cong chuẩn độ Acid–Base & Oxi hóa–Khử (KMnO₄)',
            kind: 'function',
            subpath: '.',
            summary: 'Sinh tập điểm đường cong chuẩn độ (pH hoặc thế E theo V), điểm tương đương, chất chỉ thị và sai số thực nghiệm.',
            definition: 'Tích hợp sẵn mô hình acid mạnh–base mạnh, acid yếu–base mạnh (Henderson–Hasselbalch) và Fe²⁺ + KMnO₄ (Nernst).',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildTitrationLabScene', targetId: 'fac-build-titration-scene', note: 'Dựng hình bộ chuẩn độ & đồ thị' }],
            syntax: {
              signature: 'computeTitrationCurve(experiment: TitrationExperiment, options?: { steps?: number }): TitrationCurveResult',
              parameters: [
                { name: 'experiment', type: 'TitrationExperiment', required: true, description: 'Thực thể thí nghiệm chuẩn độ.' },
                { name: 'options', type: '{ steps?: number }', required: false, description: 'Số điểm lấy mẫu (10–500, mặc định 60).' },
              ],
              returnType: 'TitrationCurveResult',
            },
            preferredTab: 'svg',
            exampleCode: `import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';
import { buildTitrationLabScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const exp = createTitrationExperiment('redox_fe_kmno4', {
  kindType: 'redox-fe2-kmno4',
  analyteName: 'FeSO4 (0.1M)',
  titrantName: 'KMnO4 (0.02M)',
  analyteVolumeMl: 25,
  analyteConcentrationM: 0.1,
  titrantConcentrationM: 0.02,
  trialsMl: [24.9, 25.05, 25.0],
});
const result = computeTitrationCurve(exp);
const scene = buildTitrationLabScene(result, { theme: 'sgk-vietnam' });
return { ...result, scene, svg: renderSvg(scene) };`,
          },
        ],
      },
      {
        id: 'compute-algorithms',
        name: 'Giải thuật mô phỏng & Hóa học Tin học (compute-algorithms)',
        description: 'Giải hệ phối trộn NPK, mô phỏng tháp chưng cất & cracking/reforming/HDS, cơ chế hữu cơ, VB/CFT, cân bằng đại số tuyến tính và phân tích đồ thị SMILES.',
        items: [
          {
            id: 'fac-formulate-npk',
            groupId: 'compute-algorithms',
            name: 'formulateNpkBlend',
            title: 'Giải bài toán phối trộn phân bón đạt tỉ lệ NPK mục tiêu',
            kind: 'function',
            subpath: '.',
            summary: 'Giải hệ tuyến tính 3×3 xác định khối lượng từng loại phân đơn/phức hợp và chất độn kèm kiểm tra tương kỵ.',
            definition: 'Dùng khử Gauss toàn phần để tìm chính xác khối lượng cần trộn và tỉ lệ NPK đạt được.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'checkFertilizerCompatibility', targetId: 'fac-check-fert-compat', note: 'Kiểm tra tương kỵ phân bón' }],
            syntax: {
              signature: 'formulateNpkBlend(input: NpkBlendInput): NpkBlendResult',
              parameters: [{ name: 'input', type: 'NpkBlendInput', required: true, description: '3 nguồn phân bón và khối lượng N, P₂O₅, K₂O mục tiêu.' }],
              returnType: 'NpkBlendResult',
            },
            preferredTab: 'table',
            exampleCode: `import { FERTILIZER_PRESETS, formulateNpkBlend } from 'fastappliedchemistry';
return formulateNpkBlend({
  nitrogenSource: FERTILIZER_PRESETS.urea,
  phosphorusSource: FERTILIZER_PRESETS['superphosphate-double'],
  potassiumSource: FERTILIZER_PRESETS['potassium-chloride'],
  targetN_Kg: 16,
  targetP2O5_Kg: 16,
  targetK2O_Kg: 8,
  totalBatchKg: 100,
});`,
          },
          {
            id: 'fac-sim-distillation',
            groupId: 'compute-algorithms',
            name: 'simulateFractionalDistillation',
            title: 'Mô phỏng chưng cất phân đoạn dầu mỏ (7 tầng sôi)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính hiệu suất và khối lượng 7 phân đoạn từ khí đồng hành (<40°C) đến nhựa đường (>500°C) theo độ API.',
            definition: 'Phân loại dầu nhẹ/trung bình/nặng và ngọt/chua theo hàm lượng lưu huỳnh.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildDistillationColumnScene', targetId: 'fac-build-distillation-scene', note: 'Vẽ tháp chưng cất SceneIR' }],
            syntax: {
              signature: 'simulateFractionalDistillation(feed: CrudeOilFeed, options?: { furnaceTempC?: number }): FractionalDistillationResult',
              parameters: [
                { name: 'feed', type: 'CrudeOilFeed', required: true, description: 'Thực thể dầu thô đầu vào.' },
                { name: 'options', type: '{ furnaceTempC?: number }', required: false, description: 'Nhiệt độ lò gia nhiệt (300–450°C).' },
              ],
              returnType: 'FractionalDistillationResult',
            },
            preferredTab: 'svg',
            exampleCode: `import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';
import { buildDistillationColumnScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const feed = createCrudeOilFeed('bach_ho', { name: 'Dầu thô Bạch Hổ', apiGravity: 38.6, sulfurPct: 0.04, massTonnes: 1000 });
const result = simulateFractionalDistillation(feed);
const scene = buildDistillationColumnScene(result, { theme: 'sgk-vietnam' });
return { ...result, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-refining-process',
            groupId: 'compute-algorithms',
            name: 'computeRefiningProcess',
            title: 'Mô phỏng Cracking, Reforming xúc tác & Khử lưu huỳnh HDS',
            kind: 'function',
            subpath: '.',
            summary: 'Tính hiệu suất xăng, mức tăng chỉ số octane (RON), lượng H₂ sinh/tiêu thụ và tỉ lệ khử lưu huỳnh.',
            definition: 'Hỗ trợ 4 quá trình chế biến hóa học cốt lõi: thermal-cracking, catalytic-cracking, catalytic-reforming và hydrodesulfurization.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeOctaneAndBiofuel', targetId: 'fac-octane-biofuel', note: 'Tính chỉ số octane nhiên liệu' }],
            syntax: {
              signature: 'computeRefiningProcess(processType: RefiningProcessType, input: RefiningProcessInput): RefiningProcessResult',
              parameters: [
                { name: 'processType', type: 'RefiningProcessType', required: true, description: '"thermal-cracking" | "catalytic-cracking" | "catalytic-reforming" | "hydrodesulfurization".' },
                { name: 'input', type: 'RefiningProcessInput', required: true, description: 'Khối lượng nguyên liệu (tấn), octane đầu, % lưu huỳnh.' },
              ],
              returnType: 'RefiningProcessResult',
            },
            preferredTab: 'table',
            exampleCode: `import { computeRefiningProcess } from 'fastappliedchemistry';
return computeRefiningProcess('catalytic-reforming', {
  feedMassTonnes: 400,
  initialOctane: 64,
  temperatureC: 495,
});`,
          },
          {
            id: 'fac-sim-mechanism',
            groupId: 'compute-algorithms',
            name: 'simulateOrganicMechanism',
            title: 'Mô phỏng bước sơ cấp 8 cơ chế phản ứng hữu cơ chuẩn',
            kind: 'function',
            subpath: '.',
            summary: 'Phân tích tốc độ, hóa học lập thể, quy tắc chọn lọc (Markovnikov, Zaitsev, ortho/para–meta) và từng bước sơ cấp.',
            definition: 'Hỗ trợ S_R, A_E, S_N1, S_N2, E1, E2, S_EAr và A_N kèm hướng dịch chuyển mũi tên cong electron.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildMechanismScene', targetId: 'fac-build-mechanism-scene', note: 'Dựng sơ đồ mũi tên cong' }],
            syntax: {
              signature: 'simulateOrganicMechanism(mechanismType: MechanismKind, input: OrganicMechanismInput): OrganicMechanismResult',
              parameters: [
                { name: 'mechanismType', type: 'MechanismKind', required: true, description: 'S_R | A_E | S_N1 | S_N2 | E1 | E2 | S_EAr | A_N.' },
                { name: 'input', type: 'OrganicMechanismInput', required: true, description: 'Cơ chất OrganicSubstrate, tác nhân reagent và điều kiện.' },
              ],
              returnType: 'OrganicMechanismResult',
            },
            preferredTab: 'svg',
            exampleCode: `import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';
import { buildMechanismScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const propene = createOrganicSubstrate('propene', {
  name: 'Propene',
  formula: 'CH3-CH=CH2',
  degree: 'secondary',
  functionalGroup: 'alkene',
});
const mech = simulateOrganicMechanism('A_E', { substrate: propene, reagent: 'HBr' });
const scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });
return { ...mech, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-analyze-vb',
            groupId: 'compute-algorithms',
            name: 'analyzeComplexVB',
            title: 'Dự đoán lai hóa, hình học & từ tính phức chất (Thuyết VB)',
            kind: 'function',
            subpath: '.',
            summary: 'Xác định lai hóa (sp, sp³, dsp², d²sp³, sp³d²), phức orbital trong/ngoài, số electron độc thân và momen từ μ (BM).',
            definition: 'Áp dụng thuyết liên kết hóa trị (Valence Bond) cho phức chất kim loại chuyển tiếp dãy thứ nhất.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeComplexCFT', targetId: 'fac-analyze-cft', note: 'Phân tích trường tinh thể CFT' }],
            syntax: {
              signature: 'analyzeComplexVB(complex: CoordinationComplex): ComplexVBResult',
              parameters: [{ name: 'complex', type: 'CoordinationComplex', required: true, description: 'Thực thể phức chất.' }],
              returnType: 'ComplexVBResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { createCoordinationComplex, analyzeComplexVB } from 'fastappliedchemistry';
const niCn4 = createCoordinationComplex('ni_cn4', {
  formula: '[Ni(CN)4]2-',
  centralMetal: 'Ni',
  oxidationState: 2,
  dElectrons: 8,
  ligand: 'CN-',
  ligandFieldStrength: 'strong',
  coordinationNumber: 4,
});
return analyzeComplexVB(niCn4);`,
          },
          {
            id: 'fac-analyze-cft',
            groupId: 'compute-algorithms',
            name: 'analyzeComplexCFT',
            title: 'Phân tích tách mức orbital d & màu sắc phức chất (Thuyết CFT)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính tách mức Δ_o/Δ_t, phức spin cao/thấp, năng lượng bền hóa trường tinh thể CFSE, bước sóng λ hấp thụ và màu quan sát.',
            definition: 'Liên kết trực tiếp cấu hình t₂g/eg với vùng hấp thụ khả kiến và màu phụ quan sát được.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildCrystalFieldScene', targetId: 'fac-build-cft-scene', note: 'Dựng giản đồ tách mức CFT' }],
            syntax: {
              signature: 'analyzeComplexCFT(complex: CoordinationComplex): ComplexCFTResult',
              parameters: [{ name: 'complex', type: 'CoordinationComplex', required: true, description: 'Thực thể phức chất.' }],
              returnType: 'ComplexCFTResult',
            },
            preferredTab: 'svg',
            exampleCode: `import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const tiAq = createCoordinationComplex('ti_h2o6', {
  formula: '[Ti(H2O)6]3+',
  centralMetal: 'Ti',
  oxidationState: 3,
  dElectrons: 1,
  ligand: 'H2O',
  ligandFieldStrength: 'moderate',
  coordinationNumber: 6,
  deltaSplittingCm1: 20300,
});
const cft = analyzeComplexCFT(tiAq);
const scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });
return { ...cft, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-balance-equation',
            groupId: 'compute-algorithms',
            name: 'balanceChemicalEquation',
            title: 'Cân bằng phương trình hóa học bằng Đại số tuyến tính (BigRat)',
            kind: 'function',
            subpath: '.',
            summary: 'Giải không gian nghiệm rỗng (nullspace) của ma trận bảo toàn nguyên tố bằng số hữu tỷ chính xác BigInt/BigRat.',
            definition: 'Cân bằng tổng quát cả các phương trình oxi hóa–khử phức tạp (KMnO₄ + FeSO₄ + H₂SO₄) không sai số dấu phẩy động.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'computeMolecularMass', targetId: 'fac-molecular-mass', note: 'Tính phân tử khối' }],
            syntax: {
              signature: 'balanceChemicalEquation(equation: string): BalancedEquationResult',
              parameters: [{ name: 'equation', type: 'string', required: true, description: 'Phương trình chứa mũi tên "->" hoặc "→".' }],
              returnType: 'BalancedEquationResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { balanceChemicalEquation } from 'fastappliedchemistry';
return balanceChemicalEquation('KMnO4 + FeSO4 + H2SO4 -> Fe2(SO4)3 + MnSO4 + K2SO4 + H2O');`,
          },
          {
            id: 'fac-analyze-lab',
            groupId: 'compute-algorithms',
            name: 'analyzeLabExperiment',
            title: 'Thiết kế & xử lý thí nghiệm thực hành (Ester, Xà phòng, Sai số, GHS)',
            kind: 'function',
            subpath: '.',
            summary: 'Tính hiệu suất cân bằng điều chế ethyl acetate, xà phòng hóa, định tính vô cơ–hữu cơ, sai số thực nghiệm và nhãn GHS.',
            definition: 'Cung cấp quy trình thao tác chuẩn, cảnh báo an toàn GHS và đánh giá định lượng cho bài thực hành.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildEsterApparatusScene', targetId: 'fac-build-ester-scene', note: 'Sơ đồ lắp ráp bình cầu chưng cất' }],
            syntax: {
              signature: 'analyzeLabExperiment(input: LabExperimentInput): LabExperimentResult',
              parameters: [{ name: 'input', type: 'LabExperimentInput', required: true, description: 'Chọn kind: ester-synthesis | saponification | qualitative-id | error-analysis | ghs-safety.' }],
              returnType: 'LabExperimentResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { analyzeLabExperiment } from 'fastappliedchemistry';
return analyzeLabExperiment({
  kind: 'ester-synthesis',
  acidMol: 0.5,
  alcoholMol: 0.75,
  equilibriumK: 4.0,
});`,
          },
          {
            id: 'fac-analyze-mol-graph',
            groupId: 'compute-algorithms',
            name: 'analyzeMolecularGraph',
            title: 'Phân tích đồ thị phân tử & chuỗi SMILES rút gọn (Cheminformatics)',
            kind: 'function',
            subpath: '.',
            summary: 'Đọc chuỗi SMILES hoặc MoleculeGraph để tính bậc đỉnh, số vòng (E - V + C), độ bất bão hòa IHD và chỉ số topo Wiener.',
            definition: 'Thuật toán cheminformatics thuần TypeScript không phụ thuộc RDKit hay WebAssembly.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'createMoleculeGraph', targetId: 'fac-create-mol-graph', note: 'Khởi tạo MoleculeGraph thủ công' }],
            syntax: {
              signature: 'analyzeMolecularGraph(smilesOrGraph: string | MoleculeGraph): MolecularGraphAnalysisResult',
              parameters: [{ name: 'smilesOrGraph', type: 'string | MoleculeGraph', required: true, description: 'Chuỗi SMILES (ví dụ "c1ccccc1", "CC(=O)OCC") hoặc thực thể MoleculeGraph.' }],
              returnType: 'MolecularGraphAnalysisResult',
            },
            preferredTab: 'metrics',
            exampleCode: `import { analyzeMolecularGraph } from 'fastappliedchemistry';
return {
  benzene: analyzeMolecularGraph('c1ccccc1'),
  ethylAcetate: analyzeMolecularGraph('CC(=O)OCC'),
};`,
          },
        ],
      },
      {
        id: 'compute-predicates',
        name: 'Phân loại, kiểm tra & chẩn đoán an toàn (compute-predicates)',
        description: 'Kiểm định điều kiện tam giác cháy, chọn chất chữa cháy an toàn, phát hiện tương kỵ phân bón và xếp hạng độ bền tiểu phân.',
        items: [
          {
            id: 'fac-analyze-fire-triangle',
            groupId: 'compute-predicates',
            name: 'analyzeFireTriangle',
            title: 'Phân tích Tam giác Cháy nổ & Dải LEL–UEL',
            kind: 'function',
            subpath: '.',
            summary: 'Kiểm tra đủ 3 đỉnh tam giác cháy (chất cháy, O₂ ≥ 14%, nguồn nhiệt) và vị trí nồng độ so với dải nổ LEL–UEL.',
            definition: 'Trả về kết luận nguy cơ nổ, khoảng an toàn tới LEL và các biện pháp phòng chống kỹ thuật.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'buildFireTriangleScene', targetId: 'fac-build-fire-scene', note: 'Dựng hình tam giác cháy nổ' }],
            syntax: {
              signature: 'analyzeFireTriangle(input: FireTriangleInput): FireTriangleResult',
              parameters: [{ name: 'input', type: 'FireTriangleInput', required: true, description: 'Nhiên liệu, % nồng độ khí cháy, % O₂, nhiệt độ và tia lửa.' }],
              returnType: 'FireTriangleResult',
            },
            preferredTab: 'svg',
            exampleCode: `import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';
import { buildFireTriangleScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';
const res = analyzeFireTriangle({
  fuel: FUEL_PRESETS.methane,
  fuelConcentrationPct: 9.2,
  oxygenPct: 21,
  ambientTempC: 28,
  hasSpark: true,
});
const scene = buildFireTriangleScene(res, { theme: 'sgk-vietnam' });
return { ...res, scene, svg: renderSvg(scene) };`,
          },
          {
            id: 'fac-classify-fire',
            groupId: 'compute-predicates',
            name: 'classifyFireAndExtinguisher',
            title: 'Phân loại đám cháy (A–F) & cảnh báo chất chữa cháy nguy hiểm',
            kind: 'function',
            subpath: '.',
            summary: 'Xếp loại đám cháy chuẩn, đề xuất bình chữa cháy phù hợp và cảnh báo phản ứng nguy hiểm (nước với Na/Mg hoặc xăng dầu).',
            definition: 'Cung cấp phương trình hóa học giải thích vì sao nước hoặc CO₂ bị cấm với đám cháy kim loại kiềm/Mg.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'analyzeFireTriangle', targetId: 'fac-analyze-fire-triangle', note: 'Phân tích tam giác cháy' }],
            syntax: {
              signature: 'classifyFireAndExtinguisher(input: FireClassificationInput): FireClassificationResult',
              parameters: [{ name: 'input', type: 'FireClassificationInput', required: true, description: 'Tên vật liệu cháy, chất chữa cháy đề xuất và cờ điện áp.' }],
              returnType: 'FireClassificationResult',
            },
            preferredTab: 'table',
            exampleCode: `import { classifyFireAndExtinguisher } from 'fastappliedchemistry';
return classifyFireAndExtinguisher({
  material: 'Kim loại Magnesium (Mg) và Natri (Na) trong phòng thí nghiệm',
  proposedAgent: 'water',
});`,
          },
          {
            id: 'fac-check-fert-compat',
            groupId: 'compute-predicates',
            name: 'checkFertilizerCompatibility',
            title: 'Phát hiện tương kỵ hóa học khi phối trộn phân bón',
            kind: 'function',
            subpath: '.',
            summary: 'Cảnh báo mất đạm NH₃ (phân ammonium + vôi Ca(OH)₂), thoái hóa lân kết tủa Ca₃(PO₄)₂ và hiện tượng chảy rữa.',
            definition: 'Kiểm tra theo cặp mọi loại phân bón trong danh sách và xuất phương trình phản ứng gây thất thoát.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'formulateNpkBlend', targetId: 'fac-formulate-npk', note: 'Phối trộn phân NPK' }],
            syntax: {
              signature: 'checkFertilizerCompatibility(fertilizers: readonly Fertilizer[]): FertilizerCompatibilityResult',
              parameters: [{ name: 'fertilizers', type: 'readonly Fertilizer[]', required: true, description: 'Mảng từ 2 loại phân bón trở lên.' }],
              returnType: 'FertilizerCompatibilityResult',
            },
            preferredTab: 'table',
            exampleCode: `import { FERTILIZER_PRESETS, checkFertilizerCompatibility } from 'fastappliedchemistry';
return checkFertilizerCompatibility([
  FERTILIZER_PRESETS['ammonium-sulfate'],
  FERTILIZER_PRESETS['superphosphate-single'],
  FERTILIZER_PRESETS['hydrated-lime'],
]);`,
          },
          {
            id: 'fac-bond-cleavage-stability',
            groupId: 'compute-predicates',
            name: 'analyzeBondCleavageAndStability',
            title: 'Phân tích phân cắt liên kết & so sánh độ bền gốc tự do / carbocation',
            kind: 'function',
            subpath: '.',
            summary: 'Phân biệt phân cắt đồng li vs dị li và xếp hạng độ bền theo bậc C, hiệu ứng +I/-I, siêu liên hợp α-H và cộng hưởng.',
            definition: 'Giải thích định lượng quy tắc Markovnikov và tính chọn lọc thế gốc tự do alkane.',
            modules: [{ name: 'fastappliedchemistry', purpose: 'Lối vào chính (.)' }],
            relatedApis: [{ name: 'simulateOrganicMechanism', targetId: 'fac-sim-mechanism', note: 'Mô phỏng cơ chế phản ứng' }],
            syntax: {
              signature: 'analyzeBondCleavageAndStability(speciesList: readonly OrganicSpeciesSpec[]): BondCleavageStabilityResult',
              parameters: [{ name: 'speciesList', type: 'readonly OrganicSpeciesSpec[]', required: true, description: 'Danh sách các tiểu phân trung gian cần xếp hạng.' }],
              returnType: 'BondCleavageStabilityResult',
            },
            preferredTab: 'table',
            exampleCode: `import { analyzeBondCleavageAndStability } from 'fastappliedchemistry';
return analyzeBondCleavageAndStability([
  { label: 'Methyl', formula: 'CH3+', intermediateType: 'carbocation', degree: 'methyl', alphaHydrogens: 0 },
  { label: 'Bậc 1 (Ethyl)', formula: 'CH3CH2+', intermediateType: 'carbocation', degree: 'primary', alphaHydrogens: 3 },
  { label: 'Bậc 2 (Isopropyl)', formula: '(CH3)2CH+', intermediateType: 'carbocation', degree: 'secondary', alphaHydrogens: 6 },
  { label: 'Bậc 3 (tert-Butyl)', formula: '(CH3)3C+', intermediateType: 'carbocation', degree: 'tertiary', alphaHydrogens: 9 },
  { label: 'Benzylic', formula: 'C6H5CH2+', intermediateType: 'carbocation', degree: 'benzylic', alphaHydrogens: 0, resonanceStructures: 4 },
]);`,
          },
        ],
      },
    ],
  },
];

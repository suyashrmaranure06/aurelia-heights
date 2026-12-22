export interface PaymentMilestone {
  stage: string;
  percentage: number;
  illustrativeNote: string;
}

export const SAMPLE_PAYMENT_PLAN: PaymentMilestone[] = [
  { stage: 'Booking Application (Illustrative)', percentage: 10, illustrativeNote: 'At reservation of unit' },
  { stage: 'Agreement Execution (Illustrative)', percentage: 10, illustrativeNote: 'Within 30 days of booking' },
  { stage: 'Plinth & Podium Completion', percentage: 15, illustrativeNote: 'Substructure milestone' },
  { stage: 'Superstructure Slabs (5 Stages × 7%)', percentage: 35, illustrativeNote: 'Linked to slab casting' },
  { stage: 'Brickwork, Plaster & MEP', percentage: 15, illustrativeNote: 'Internal services stage' },
  { stage: 'Flooring & External Facade', percentage: 10, illustrativeNote: 'Finishing stage' },
  { stage: 'Offer of Possession (Illustrative)', percentage: 5, illustrativeNote: 'Final handover milestone' },
];

export interface CostComponent {
  id: '1bhk' | '2bhk' | '3bhk';
  label: string;
  basePrice: number;
  floorRisePerFloor: number;
  coveredParking: number;
  clubAndInfra: number;
}

export const SAMPLE_COST_COMPONENTS: CostComponent[] = [
  {
    id: '1bhk',
    label: '1 BHK Residence (485 sq.ft. Carpet)',
    basePrice: 5400000,
    floorRisePerFloor: 35000,
    coveredParking: 350000,
    clubAndInfra: 250000,
  },
  {
    id: '2bhk',
    label: '2 BHK Residence (745 sq.ft. Carpet)',
    basePrice: 8250000,
    floorRisePerFloor: 50000,
    coveredParking: 450000,
    clubAndInfra: 350000,
  },
  {
    id: '3bhk',
    label: '3 BHK Signature (1,065 sq.ft. Carpet)',
    basePrice: 11800000,
    floorRisePerFloor: 65000,
    coveredParking: 700000, // 2 bays illustrative
    clubAndInfra: 450000,
  },
];

export type UnitStatus = 'Available (Sample)' | 'Sample Reserved' | 'Sample Sold';

export interface SampleUnit {
  unitNumber: string;
  tower: 'Tower A' | 'Tower B' | 'Tower C';
  floor: number;
  configId: '1bhk' | '2bhk' | '3bhk';
  facing: string;
  status: UnitStatus;
}

export function generateSampleUnits(tower: 'Tower A' | 'Tower B' | 'Tower C', floor: number): SampleUnit[] {
  const configs: Array<'1bhk' | '2bhk' | '3bhk'> =
    tower === 'Tower A'
      ? ['1bhk', '2bhk', '2bhk', '1bhk']
      : tower === 'Tower B'
      ? ['2bhk', '2bhk', '3bhk', '2bhk']
      : ['3bhk', '2bhk', '3bhk', '3bhk'];

  const facings = ['East', 'North-East', 'West', 'North'];
  const statuses: UnitStatus[] = ['Available (Sample)', 'Sample Reserved', 'Available (Sample)', 'Sample Sold'];

  return configs.map((configId, idx) => {
    const unitNum = `${tower.slice(-1)}-${floor}${String(idx + 1).padStart(2, '0')}`;
    const deterministicIdx = (floor + idx + tower.charCodeAt(tower.length - 1)) % statuses.length;
    return {
      unitNumber: unitNum,
      tower,
      floor,
      configId,
      facing: facings[idx % facings.length],
      status: statuses[deterministicIdx],
    };
  });
}

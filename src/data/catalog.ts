export type InterestDivision = 'Trading' | 'Instruments' | 'Other';

export type TradingFilterGroup = 'All' | 'Raw Materials' | 'Mechanical' | 'Electrical' | 'Piping';

export interface TradingCategory {
  code: string;
  group: Exclude<TradingFilterGroup, 'All'>;
  title: string;
  subtitle: string;
  summary: string;
  standards: string;
  leadTime: string;
  incoterms: string;
  typicalSpecs: string[];
  deliverables: string[];
}

export interface InstrumentSpecRow {
  label: string;
  value: string;
}

export interface InstrumentModelItem {
  modelCode: string;
  name: string;
  range: string;
  accuracy: string;
  output: string;
}

export interface InstrumentGroup {
  id: number;
  tabLabel: string;
  groupCode: string;
  title: string;
  certification: string;
  specs: InstrumentSpecRow[];
  models: InstrumentModelItem[];
  applications: string;
}

export interface CalibrationScheduleRow {
  discipline: string;
  referenceStandard: string;
  recommendedInterval: string;
  labTurnaround: string;
}

export interface BrandPartner {
  name: string;
  category: string;
  division: InterestDivision;
  scope: string;
  leadNote: string;
}

export interface PolicyDocument {
  id: 'terms' | 'iso' | 'privacy';
  title: string;
  reference: string;
  sections: { heading: string; body: string }[];
}

export const STITCH_ASSETS = {
  logo: '/assets/aistudio/JK_Enterprises_Royal_Blue_Logo_ecab094c.png',
  tradingPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrDnfYi4VJ4qx58mBRzoGA2An-TeE9hkqWGqEsmW13zyNVs9zVDnwxzM2yRCNNzeHCy4N4UPwn6SRhqKIlUh7l4u0WZlbXj39YdQrhcx0N7ZoYjmIO4kKBHJCIqD7vM-kmGm7AJbIP-6BGUo-AKL4SfnAoTDO32TquqaBqNwUl8BJcYuxK2jfNclLnsbH_7hvKKMiPQ5XluTrhFbjTDlqnergXX1euaFVQjR7Jdh_8TzhD-Pyw',
  instrumentsPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrC41I5yiUhePHLkFe1Trs2ZZMSgvcQ0ly2A47k0Iv181UbT1LOud60FHPgIEg68IaEvJrWPxlX9bvc6pxMsDp7P4ev83_JGa2G1KmCljH3R38KlIu9H-l9PcjVi_Q8KU1EnCfeiEGoX6u8Xe8n5MkNGN2tcr41kJlDscUFs8TvHh0WfnlK_P1u87Tzg_wAZDXi-HGX16ZPrtHdQy208qN1Ju8CPiZR5VkgqPZZVIFYeFoGqGvk',
};

export const TRADING_CATEGORIES: TradingCategory[] = [
  {
    code: 'TRD-RAW-001',
    group: 'Raw Materials',
    title: 'Industrial Raw Materials & Chemicals',
    subtitle: 'High-purity industrial supply',
    summary:
      'High-purity polymers, specialty solvents, technical reagents, and corrosion inhibitors certified to international lot standards.',
    standards: 'ASTM D4175 / REACH / ISO 9001 Lot Traceable',
    leadTime: '7–14 business days (palletized & bulk IBC)',
    incoterms: 'FOB, CIF, DDP Corridor Hub',
    typicalSpecs: [
      'Industrial-grade MEG, IPA & glycol heat-transfer fluids (99.8% min purity)',
      'Amine-based pipeline corrosion & scale inhibitors (200L drums / 1,000L IBC)',
      'Engineering polymer resins (PTFE, PEEK, HDPE industrial grades)',
    ],
    deliverables: [
      'Certificate of Analysis (CoA) per drum/IBC batch',
      '16-section GHS Safety Data Sheets (SDS)',
      'Sealed moisture-barrier chemical palletization',
    ],
  },
  {
    code: 'TRD-MEC-002',
    group: 'Mechanical',
    title: 'Heavy Machinery & Mechanical Spares',
    subtitle: 'Precision mechanical assemblies',
    summary:
      'Industrial bearings, severe-service valves, hydraulic power packs, planetary drive gearboxes, and replacement kinetic assemblies.',
    standards: 'API 6D / ISO 281 / DIN 3990 Gear Spec',
    leadTime: '10–21 business days ex-works dispatch',
    incoterms: 'EXW, FCA, CIF Port of Entry',
    typicalSpecs: [
      'Spherical roller & angular contact bearings (bore 40 mm – 600 mm)',
      'Trunnion-mounted ball & globe control valves (ASME Class 150 – 1500)',
      'High-pressure axial piston hydraulic pumps & modular power units',
    ],
    deliverables: [
      'Dimensional CMM tolerance verification logs',
      'OEM serial parity & dynamic balance certificates',
      'VCI anti-corrosion export crating',
    ],
  },
  {
    code: 'TRD-ELE-003',
    group: 'Electrical',
    title: 'Electrical & Power Distribution Supplies',
    subtitle: 'High/Medium voltage infrastructure',
    summary:
      'Industrial switchgear, vacuum circuit breakers, sandwich busways, dry-type transformer components, and panel assemblies.',
    standards: 'IEC 62271 / IEEE C37 / UL Listed Assemblies',
    leadTime: '14–28 business days for configured panels',
    incoterms: 'CIF, DAP Site Receiving Dock',
    typicalSpecs: [
      'Medium-voltage 11 kV / 33 kV metal-clad switchgear & VCB modules',
      'Copper & aluminum sandwich busbar trunking (800 A – 5,000 A)',
      'Cast-resin dry-type transformer coils, surge arresters & protection relays',
    ],
    deliverables: [
      'Factory dielectric withstand & routine test reports',
      'Single-line schematic & busbar torque records',
      'Shock-monitored air-ride container transport',
    ],
  },
  {
    code: 'TRD-PIP-004',
    group: 'Piping',
    title: 'Piping, Tubing & Flange Assemblies',
    subtitle: 'Pressure containment metallurgy',
    summary:
      'Austenitic stainless steel 316L, duplex seamless tubing, ASME/DIN rated weld-neck flanges, and high-pressure gasket manifolds.',
    standards: 'ASME B16.5 / ASTM A312 / NACE MR0175',
    leadTime: '5–12 business days from hub stock',
    incoterms: 'FOB, CFR, DDP Project Site',
    typicalSpecs: [
      'Seamless 316L / UNS S32205 Duplex instrumentation tubing (1/4" – 2" OD)',
      'ASME B16.5 weld-neck, slip-on & blind flanges (Class 150 – 2500)',
      'Spiral-wound PTFE/graphite gaskets & B7/2H stud bolt kits',
    ],
    deliverables: [
      'EN 10204 Type 3.1 Mill Test Certificates (MTC)',
      'Positive Material Identification (PMI) alloy readout',
      'Hydrostatic & non-destructive PMI inspection file',
    ],
  },
];

export const TRADING_PROTOCOL_STEPS = [
  {
    step: '01.',
    title: 'Technical Enquiry',
    description:
      'Line item reconciliation against required engineering tolerances, ASTM/DIN standards, and metallurgy.',
  },
  {
    step: '02.',
    title: 'Transparent Quotation',
    description:
      'Firm unit economics, Incoterms parameters, lead schedules, and origin mill certificate commitments.',
  },
  {
    step: '03.',
    title: 'Verified Procurement',
    description:
      'Direct lot inspection at primary manufacturer dispatch points with compliance audit tracking.',
  },
  {
    step: '04.',
    title: 'On-time Logistics',
    description:
      'Customs clearance brokerage, multi-modal freight handling, and scheduled direct-to-site delivery.',
  },
];

export const INSTRUMENT_GROUPS: InstrumentGroup[] = [
  {
    id: 0,
    tabLabel: 'Pressure Measurement & Calibrators',
    groupCode: 'Instrument Group A-10',
    title: 'Digital Pressure Calibrators & Transmitters',
    certification: 'ISO 17025 Ready',
    specs: [
      { label: 'Measurement Range', value: '-1 to 1,000 bar (-14.5 to 15,000 psi)' },
      { label: 'Accuracy Class', value: '±0.025% of Full Scale (traceable)' },
      { label: 'Operating Temperature', value: '-10°C to +55°C (14°F to 131°F)' },
      { label: 'Ingress Protection', value: 'IP67 Enclosure Rating (Waterproof)' },
      { label: 'Interface Protocols', value: 'HART 7, Modbus RTU, 4-20mA Loop' },
    ],
    models: [
      {
        modelCode: 'JKE-PR-710',
        name: 'Handheld Pneumatic Pressure Calibrator',
        range: '-0.95 to 40 bar',
        accuracy: '±0.025% FS',
        output: 'HART 7 / mA Loop',
      },
      {
        modelCode: 'JKE-PR-850',
        name: 'Differential Process Transmitter',
        range: '0 to 400 bar',
        accuracy: '±0.04% Span',
        output: '4-20mA + HART 7',
      },
      {
        modelCode: 'JKE-PR-990',
        name: 'Hydraulic Deadweight Reference Tester',
        range: '10 to 1,000 bar',
        accuracy: '±0.015% Reading',
        output: 'Primary Standard',
      },
    ],
    applications:
      'Oil & Gas refining pressure manifolds, pharmaceutical batch reactors, steam power generation lines, and municipal hydraulic testing benches.',
  },
  {
    id: 1,
    tabLabel: 'Flow & Gas Metering',
    groupCode: 'Instrument Group B-20',
    title: 'Electromagnetic & Coriolis Mass Flowmeters',
    certification: 'High Accuracy',
    specs: [
      { label: 'Nominal Diameters', value: 'DN 15 to DN 2000 (1/2" to 78")' },
      { label: 'Flow Measurement Accuracy', value: '±0.1% mass flow (Coriolis standard)' },
      { label: 'Fluid Temperature Range', value: '-50°C to +200°C (-58°F to 392°F)' },
      { label: 'Flange Pressure Ratings', value: 'PN 16 to PN 100 / ASME Class 150-600' },
      { label: 'Outputs & Comms', value: 'EtherNet/IP, PROFINET, Foundation Fieldbus' },
    ],
    models: [
      {
        modelCode: 'JKE-FL-210',
        name: 'Twin-Tube Coriolis Mass Flowmeter',
        range: 'DN 15 – DN 150',
        accuracy: '±0.10% Mass',
        output: 'PROFINET / 4-20mA',
      },
      {
        modelCode: 'JKE-FL-340',
        name: 'PTFE-Lined Electromagnetic Flowmeter',
        range: 'DN 25 – DN 2000',
        accuracy: '±0.20% Rate',
        output: 'Modbus / EtherNet/IP',
      },
      {
        modelCode: 'JKE-FL-480',
        name: 'Thermal Mass Industrial Gas Meter',
        range: '0.2 to 220 Nm/s',
        accuracy: '±0.75% Reading',
        output: 'HART 7 / Pulse',
      },
    ],
    applications:
      'Continuous chemical batch dosing, wastewater distribution monitoring, and hydrocarbon pipeline fiscal metering.',
  },
  {
    id: 2,
    tabLabel: 'Temperature Sensing',
    groupCode: 'Instrument Group C-30',
    title: 'RTD Assemblies & Infrared Pyrometers',
    certification: 'Thermal Spec',
    specs: [
      { label: 'Thermal Span', value: '-200°C to +1,600°C depending on sensor' },
      { label: 'Element Type', value: 'Pt100 Class A / Type K, S Thermocouple' },
      { label: 'Sheath Metallurgy', value: 'Inconel 600, Hastelloy C-276, 316Ti SS' },
      { label: 'Response Speed (t0.5)', value: '< 1.8 seconds in fluid test' },
      { label: 'Digital Head Output', value: 'IO-Link / 4-20mA with galvanic isolation' },
    ],
    models: [
      {
        modelCode: 'JKE-TM-105',
        name: 'Duplex Pt100 Barstock Thermowell RTD',
        range: '-200°C to +600°C',
        accuracy: 'IEC 60751 Class A',
        output: 'IO-Link / 4-20mA',
      },
      {
        modelCode: 'JKE-TM-240',
        name: 'Dry-Block Field Temperature Calibrator',
        range: '-35°C to +650°C',
        accuracy: '±0.10°C',
        output: 'USB / Reference RTD',
      },
      {
        modelCode: 'JKE-TM-510',
        name: 'Two-Color Ratio Infrared Pyrometer',
        range: '+400°C to +1,600°C',
        accuracy: '±0.5% Reading',
        output: 'RS-485 / 4-20mA',
      },
    ],
    applications:
      'Heat treatment furnaces, pharmaceutical autoclaves, cryogenic storage containment, and thermal boiler flue profiling.',
  },
  {
    id: 3,
    tabLabel: 'Analytical Lab Devices',
    groupCode: 'Instrument Group D-40',
    title: 'Process pH, Conductivity & Gas Analyzers',
    certification: 'Class I Div 2',
    specs: [
      { label: 'pH / Redox Range', value: '0 to 14 pH / -1,500 to +1,500 mV' },
      { label: 'Conductivity Precision', value: '0.05 µS/cm to 2,000 mS/cm (±0.5%)' },
      { label: 'Gas Stream Detection', value: 'O2, CO, CO2, H2S paramagnetic/NDIR' },
      { label: 'Hazardous Certification', value: 'ATEX Zone 1 / IECEx Ex d IIC T6' },
      { label: 'Diagnostic Interface', value: 'Digital Memosens / Bluetooth Low Energy' },
    ],
    models: [
      {
        modelCode: 'JKE-AN-610',
        name: 'Memosens Inline pH & ORP Transmitter',
        range: '0 – 14 pH',
        accuracy: '±0.01 pH',
        output: 'HART 7 / Memosens',
      },
      {
        modelCode: 'JKE-AN-720',
        name: 'Toroidal Inductive Conductivity Sensor',
        range: '0.05 µS – 2,000 mS/cm',
        accuracy: '±0.5% Reading',
        output: '4-20mA / Modbus',
      },
      {
        modelCode: 'JKE-AN-890',
        name: 'Multi-Component NDIR Flue Gas Analyzer',
        range: 'O2 / CO / CO2 / H2S',
        accuracy: '±1.0% Span',
        output: 'Ethernet / 4-20mA',
      },
    ],
    applications:
      'Ultra-pure water for microelectronics, continuous emissions monitoring systems (CEMS), and food & beverage CIP verification.',
  },
];

export const CALIBRATION_SCHEDULE: CalibrationScheduleRow[] = [
  {
    discipline: 'Pressure & Vacuum Gauges / Calibrators',
    referenceStandard: 'ISO/IEC 17025 · DKD-R 6-1',
    recommendedInterval: '12 Months',
    labTurnaround: '3–5 Business Days',
  },
  {
    discipline: 'Coriolis & Electromagnetic Flowmeters',
    referenceStandard: 'ISO 4185 Gravimetric Rig',
    recommendedInterval: '12–24 Months',
    labTurnaround: '5–7 Business Days',
  },
  {
    discipline: 'RTD Probes, Thermocouples & Dry Blocks',
    referenceStandard: 'ITS-90 · IEC 60751',
    recommendedInterval: '12 Months',
    labTurnaround: '3 Business Days',
  },
  {
    discipline: 'Process pH, Conductivity & Gas Analyzers',
    referenceStandard: 'NIST Traceable Buffers / Span Gas',
    recommendedInterval: '6 Months',
    labTurnaround: '2–4 Business Days',
  },
];

export const CALIBRATION_FRAMEWORK = [
  {
    title: 'NABL traceable calibration',
    description:
      'Certified laboratory tests verifying equipment against ISO/IEC 17025 standards.',
  },
  {
    title: 'On-site commissioning',
    description:
      'Factory-trained engineers for process line sensor mounting and telemetry checks.',
  },
  {
    title: 'Multi-year warranty support',
    description:
      'Standard OEM backing with comprehensive turnaround guarantees for critical spares.',
  },
  {
    title: 'Technical operator training',
    description:
      'Standard operating procedure handover and routine zero-drift calibration courses.',
  },
];

export const OPERATING_STANDARDS = [
  {
    title: 'Traceability',
    description:
      'Complete material batch tracking from source mill blast furnace to final installation port.',
  },
  {
    title: 'Calibration Rigor',
    description:
      'Zero compromise on measurement tolerance, certified under strict laboratory environments.',
  },
  {
    title: 'Operational Continuity',
    description:
      'Standardized inventory buffers safeguarding continuous plant operations against stockout events.',
  },
];

export const VERIFIED_REGISTRATIONS = [
  'ISO 9001:2015 Registered',
  'IEC Calibration Standards',
  'Import-Export License (IEC)',
  'Dun & Bradstreet Verified',
];

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    name: 'WIKA',
    category: 'Pressure & Temp',
    division: 'Instruments',
    scope:
      'Bourdon tube gauges, differential pressure transmitters, diaphragm seals, and primary deadweight testers.',
    leadNote: 'Direct calibration certification available prior to dispatch.',
  },
  {
    name: 'YOKOGAWA',
    category: 'Automation Systems',
    division: 'Instruments',
    scope:
      'DPharp pressure transmitters, vortex flowmeters, process gas analyzers, and distributed control loop hardware.',
    leadNote: 'Supported with HART 7 & Fieldbus commissioning engineers.',
  },
  {
    name: 'EMERSON',
    category: 'Rosemount / Fisher',
    division: 'Instruments',
    scope:
      'Rosemount radar level & Coriolis meters alongside Fisher severe-service control valves and actuators.',
    leadNote: 'Authorized lot sourcing with full OEM serial traceability.',
  },
  {
    name: 'E+H',
    category: 'Process Flowmeters',
    division: 'Instruments',
    scope:
      'Endress+Hauser Promag electromagnetic flowmeters, Promass Coriolis sensors, and Memosens liquid analysis.',
    leadNote: 'Factory-calibrated skid assemblies and CIP hygienic fittings.',
  },
  {
    name: 'FLUKE',
    category: 'Precision Calibrators',
    division: 'Instruments',
    scope:
      'Process loop calibrators, multifunction pressure modules, thermal imagers, and benchtop reference multimeters.',
    leadNote: 'Supplied with ISO 17025 / NIST traceable laboratory certificates.',
  },
  {
    name: 'SANDVIK',
    category: 'Piping & Metallurgy',
    division: 'Trading',
    scope:
      'Seamless duplex and austenitic 316L stainless instrumentation tubing, heat-exchanger tubes, and high-alloy billets.',
    leadNote: 'Accompanied by EN 10204 3.1 MTC and PMI verification.',
  },
];

export const POLICY_DOCUMENTS: Record<'terms' | 'iso' | 'privacy', PolicyDocument> = {
  terms: {
    id: 'terms',
    title: 'Compliance & Commercial Terms',
    reference: 'Document Ref: JKE-COM-2026',
    sections: [
      {
        heading: 'Procurement & Incoterms Governance',
        body: 'All physical commodities, mechanical spares, and instrumentation orders are fulfilled under ICC Incoterms 2020 as stated on the formal proforma quotation. Risk transfer and freight insurance schedules are explicitly itemized prior to PO confirmation.',
      },
      {
        heading: 'Lot Traceability & Mill Certificates',
        body: 'Metallic piping, flange assemblies, and specialty chemicals ship with verifiable EN 10204 Type 3.1 Material Test Certificates or lot-matched Certificates of Analysis (CoA).',
      },
      {
        heading: 'Warranty & Returns',
        body: 'New OEM instrumentation carries the applicable manufacturer warranty plus JK Enterprises laboratory calibration verification for 12 months from commissioning date.',
      },
    ],
  },
  iso: {
    id: 'iso',
    title: 'ISO Quality & Calibration Standards',
    reference: 'Quality Management System: ISO 9001:2015 / ISO/IEC 17025',
    sections: [
      {
        heading: 'Quality Management Scope',
        body: 'JK Enterprises maintains audited quality management protocols governing vendor qualification, incoming dimensional inspection, environmental warehousing, and export packaging integrity.',
      },
      {
        heading: 'Traceable Metrology Chain',
        body: 'All pressure, thermal, and electrical loop calibration services reference primary standards traceable to NABL and international metrology institutes with documented uncertainty budgets.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Corporate Privacy & RFP Confidentiality',
    reference: 'Policy Ref: JKE-SEC-2026',
    sections: [
      {
        heading: 'RFQ & Technical Specification Protection',
        body: 'Engineering drawings, P&ID excerpts, bill-of-materials spreadsheets, and pricing schedules submitted through our Technical Desk are treated as strictly confidential commercial records.',
      },
      {
        heading: 'Contact Information Use',
        body: 'Submitted contact details are used solely to issue formal quotations, compliance certificates, and logistics dispatch notifications. JK Enterprises never sells or distributes client procurement records.',
      },
    ],
  },
};

export type ScanData = {
  wrist: number;
  forearm: number;
  bicep: number;
  length: number;
};

export type ApiResponse = {
  raw: ScanData;
  processed: ScanData;
};

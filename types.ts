
export interface PageProps {
  onNext: () => void;
  onPrev?: () => void;
}

export enum PhaseTwoStep {
  ENVELOPE = 'ENVELOPE',
  MAIN_CARD = 'MAIN_CARD',
  LETTER = 'LETTER',
  KISSES = 'KISSES',
  COUPONS = 'COUPONS',
  SONG = 'SONG',
  FINAL_PROPOSAL = 'FINAL_PROPOSAL',
  SUCCESS = 'SUCCESS'
}

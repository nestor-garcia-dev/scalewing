import { createContext, useContext } from 'react';

/** True inside a `SummaryGrid` cell, where a card fills the cell's height. */
const SummaryGridCellContext = createContext(false);

export const SummaryGridCellProvider = SummaryGridCellContext.Provider;

export function useInSummaryGridCell(): boolean {
  return useContext(SummaryGridCellContext);
}

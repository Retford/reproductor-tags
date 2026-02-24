import { getTrashAt } from './getTrashAt';

export const safeSeekTime = (time: number): number => {
  const trash = getTrashAt(time);
  return trash ? trash.end : time;
};

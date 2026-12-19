const ENTER_OFFSET_PX = 8;

export const CARD_ENTER = {
  initial: { opacity: 0, y: ENTER_OFFSET_PX },
  animate: { opacity: 1, y: 0 },
};

export const LIST_ITEM = {
  initial: { opacity: 0, x: -ENTER_OFFSET_PX },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: ENTER_OFFSET_PX },
};

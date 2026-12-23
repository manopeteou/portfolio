export const motionDurations = {
  quick: 0.18,
  standard: 0.35,
  reveal: 0.55,
} as const;

export const motionEasing = {
  standard: [0.22, 1, 0.36, 1] as const,
  gentle: [0.4, 0, 0.2, 1] as const,
};

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionDurations.standard,
      ease: motionEasing.standard,
    },
  },
};

export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: motionDurations.standard },
  },
};

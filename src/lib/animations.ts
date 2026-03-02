// Animation easing functions
export const easings = {
  outExpo: [0.19, 1, 0.22, 1] as const,
  inOutQuint: [0.86, 0, 0.07, 1] as const,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

// Animation durations (in seconds)
export const durations = {
  quick: 0.3,
  standard: 0.5,
  entrance: 0.8,
  slow: 1.2,
};

// Framer Motion variants
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.entrance,
      ease: easings.outExpo,
    },
  },
};

export const fadeIn = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.standard,
      ease: easings.ease,
    },
  },
};

export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.entrance,
      ease: easings.outExpo,
    },
  },
};

export const slideInRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.entrance,
      ease: easings.outExpo,
    },
  },
};

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
};

// Stagger container variant
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Stagger item variant
export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
};

// Hero text reveal variant
export const heroTextReveal = {
  hidden: {
    opacity: 0,
    y: '100%',
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: easings.outExpo,
    },
  },
};

// Card hover animation
export const cardHover = {
  rest: {
    y: 0,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
  hover: {
    y: -4,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
};

// Image scale on hover
export const imageScale = {
  rest: {
    scale: 1,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: durations.standard,
      ease: easings.outExpo,
    },
  },
};

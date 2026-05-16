export const defaultQueueConfig =
  {
    attempts: 3,

    backoff: {
      type:
        "exponential",

      delay: 5000,
    },

    removeOnComplete: 100,

    removeOnFail: 50,
  };
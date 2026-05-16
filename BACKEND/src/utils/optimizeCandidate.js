const optimizeCandidate = (
  candidate
) => {
  return {
    name:
      candidate.parsedData
        ?.name || "",

    skills:
      candidate.parsedData
        ?.skills?.slice(
          0,
          10
        ) || [],

    experience:
      candidate.parsedData
        ?.experience || "",

    score:
      candidate.score,
  };
};

export default optimizeCandidate;
const extractJSON = (
  text
) => {
  try {
    const cleaned =
      text
        .replace(
          /```json/g,
          ""
        )
        .replace(
          /```/g,
          ""
        )
        .trim();

    return JSON.parse(
      cleaned
    );
  } catch (error) {
    console.log(
      "JSON Extract Error:",
      error.message
    );

    throw new Error(
      "Invalid JSON response"
    );
  }
};

export default extractJSON;
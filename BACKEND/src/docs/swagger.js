import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title:
        "AI HR API",

      version: "1.0.0",
    },

    servers: [
      {
        url:
          "http://localhost:5000/api/v1",
      },
    ],
  },

  apis: ["./src/modules/**/*.js"],
};

const swaggerSpec =
  swaggerJsdoc(options);

export default swaggerSpec;
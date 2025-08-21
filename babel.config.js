export default {
  presets: [
    [
      "@babel/preset-env",
      {
        targets: {
          node: "current", // Configuración para Jest (Node.js)
        },
      },
    ],
    [
      "@babel/preset-react", // Si usas React
      {
        runtime: "automatic", // <-- Añade esto
        importSource: "react", // Opcional, pero recomendado para React 17+
      },
    ],
  ],
};

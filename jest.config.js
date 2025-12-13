/** @type {import('ts-jest').JestConfigWithTsJest} */
export default {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
        // Eliminamos la configuración 'tsconfig' aquí para que use el archivo tsconfig.json real
      },
    ],
  },
  transformIgnorePatterns: ['/node_modules/'],
  
  // Configuración de Cobertura (Usamos el proveedor por defecto 'babel' al no especificar 'v8')
  collectCoverage: true,
  collectCoverageFrom: [
    'src/repositories/**/*.ts',
    'src/schemas/**/*.ts',
    'src/types/**/*.ts'
  ],
};
module.exports = function(config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', 'karma-typescript'],
    
    files: [
      'src/**/*.ts',
      'src/**/*.tsx',
      'src/**/*.spec.ts',
      'src/**/*.spec.tsx'
    ],
    
    preprocessors: {
      'src/**/*.ts': ['karma-typescript'],
      'src/**/*.tsx': ['karma-typescript'],
      'src/**/*.spec.ts': ['karma-typescript']
    },
    
    karmaTypescriptConfig: {
      compilerOptions: {
        target: 'ES2020',
        lib: ['ES2020', 'DOM', 'DOM.Iterable'],
        jsx: 'react',
        module: 'commonjs',
        moduleResolution: 'node',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
        skipLibCheck: true
      },
      exclude: ['node_modules']
    },
    
    reporters: ['progress', 'karma-typescript'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['Chrome'],
    singleRun: false,
    concurrency: Infinity
  });
};
import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import tslint from 'rollup-plugin-tslint';
import pkg from './package.json';

const plugins = [
  tslint(),
  nodeResolve({
    mainFields: ['module', 'jsnext:main', 'main'],
    extensions: ['.mjs', '.js', '.json', '.node', '.ts'],
    browser: true,
    preferBuiltins: false
  }),
  commonjs(),
  typescript({
    tsconfig: './tsconfig.json',
    declaration: false,
    declarationDir: null
  })
];

export default [
  {
    input: 'src/index.ts',
    output: [
      {
        file: pkg.main,
        format: 'es'
      }
    ],
    plugins: plugins,
    external: (id) => {
      if(id.includes('@pixi') || id === 'springroll' || id === 'pixi-animate' || id === 'pixi-sound' || id === 'pixi.js'){
        return true;
      }
      return false;
    }
  }
];

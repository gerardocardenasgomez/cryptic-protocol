import type { RGBA } from './types/webgl-types';

const greyColor: RGBA = [0.2, 0.2, 0.2, 1.0];

const wasmModule = await import('../build/untouched.js');

console.log(wasmModule);

const addResult = wasmModule.add(1, 2);
console.log(addResult);

const appContainer = document.getElementById('app') as HTMLElement;
const canvas = document.createElement('canvas') as HTMLCanvasElement;

if (!appContainer) {
    throw new Error('Failed to find the #app element');
}

if (!canvas) {
    throw new Error('Failed to create the canvas element');
}

appContainer.appendChild(canvas);

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const gl = canvas.getContext('webgl2');

if (!gl) {
    throw new Error('failed to get webgl2 context');
}

gl.viewport(0, 0, canvas.width, canvas.height);

gl.clearColor(...greyColor);
gl.clear(gl.COLOR_BUFFER_BIT);
gl.enable(gl.DEPTH_TEST);
gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
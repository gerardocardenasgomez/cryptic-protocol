// Simple AssemblyScript functions for testing
// This file uses AssemblyScript syntax (similar to TypeScript but compiled to WASM)

export function add(a: i32, b: i32): i32 {
  return a + b;
}

export function multiply(a: f32, b: f32): f32 {
  return a * b;
}

export function fibonacci(n: i32): i32 {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Simple math function that could be useful for game calculations
export function distance(x1: f32, y1: f32, x2: f32, y2: f32): f32 {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy) as f32;
}

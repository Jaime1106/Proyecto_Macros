
import { describe, it, expect } from "vitest";
import { increment, decrement, reset } from "./counter";

describe("Contador de repeticiones", () => {
  it("debe incrementar el contador", () => {
    expect(increment(0)).toBe(1);
  });

  it("debe incrementar un valor existente", () => {
    expect(increment(5)).toBe(6);
  });

  it("debe disminuir el contador", () => {
    expect(decrement(5)).toBe(4);
  });

  it("no debe permitir valores negativos", () => {
    expect(decrement(0)).toBe(0);
  });

  it("debe reiniciar el contador", () => {
    expect(reset()).toBe(0);
  });
});

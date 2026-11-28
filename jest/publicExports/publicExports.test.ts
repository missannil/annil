import "miniprogram-simulate";
import * as Annil from "../../src";

test("exports runtime APIs from the package root", () => {
  const runtimeExports = [
    Annil.ChunkComponent,
    Annil.configure,
    Annil.CustomComponent,
    Annil.debounce,
    Annil.deepClone,
    Annil.deepEqual,
    Annil.DefineComponent,
    Annil.isEmptyObject,
    Annil.navigateBack,
    Annil.navigateTo,
    Annil.nonNullable,
    Annil.redirectTo,
    Annil.RootComponent,
    Annil.throttle,
    Annil.typeEqual,
  ];

  expect(runtimeExports.every((value) => typeof value === "function")).toBe(true);
});

import "miniprogram-simulate";
import { configure } from "../../src";
import { getAnnilConfig } from "../../src/config";

test("configure updates supplied groups and replaces instance.injectInfo as a whole", () => {
  const firstInjectInfo = {
    data: {
      injectStr: "first",
      injectNum: 1,
      first: true,
    },
    store: {
      injectTheme: () => "dark" as const,
    },
    methods: {
      injectMethodA: (data: string) => data,
      injectMethodB: (data: number) => data,
    },
  };
  configure({ instance: { injectInfo: firstInjectInfo } });

  configure({ store: { undefinedValue: "ignore" } });

  expect(getAnnilConfig().instance.injectInfo).toBe(firstInjectInfo);
  expect(getAnnilConfig().store.undefinedValue).toBe("ignore");

  const replacementInjectInfo = {
    data: {
      injectStr: "second",
      injectNum: 2,
      second: true,
    },
    store: {
      injectTheme: () => "light" as const,
    },
    methods: {
      injectMethodA: (data: string) => data,
      injectMethodB: (data: number) => data,
    },
  };
  configure({ instance: { injectInfo: replacementInjectInfo } });

  expect(getAnnilConfig().instance.injectInfo).toBe(replacementInjectInfo);
  expect(getAnnilConfig().store.undefinedValue).toBe("ignore");

  configure({ store: { undefinedValue: "warn" } });

  expect(getAnnilConfig().instance.injectInfo).toBe(replacementInjectInfo);
  expect(getAnnilConfig().store.undefinedValue).toBe("warn");
});

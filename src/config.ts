import type { IInjectInfo } from "./api/InstanceInject/injectInfo";

export type UndefinedStoreValuePolicy = "warn" | "ignore";

export interface AnnilConfig {
  instance: {
    injectInfo: IInjectInfo | undefined;
  };
  store: {
    undefinedValue: UndefinedStoreValuePolicy;
  };
}

export type AnnilConfigOptions = {
  [Section in keyof AnnilConfig]?: Partial<AnnilConfig[Section]>;
};

let config: AnnilConfig = {
  instance: {
    injectInfo: undefined,
  },
  store: {
    undefinedValue: "warn",
  },
};

/**
 * 配置 Annil 全局选项。未提供的功能组保持不变；传入 injectInfo 时替换整份注入配置。
 */
export function configure(options: AnnilConfigOptions): void {
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("Annil config must be an object.");
  }

  for (const key of Object.keys(options)) {
    if (key !== "instance" && key !== "store") {
      throw new TypeError(`Unknown Annil config section "${key}".`);
    }
  }

  let injectInfo = config.instance.injectInfo;
  const instanceOptions = options.instance;
  if (instanceOptions !== undefined) {
    if (typeof instanceOptions !== "object" || instanceOptions === null || Array.isArray(instanceOptions)) {
      throw new TypeError("Annil config \"instance\" must be an object.");
    }

    for (const key of Object.keys(instanceOptions)) {
      if (key !== "injectInfo") {
        throw new TypeError(`Unknown Annil instance config option "${key}".`);
      }
    }

    const nextInjectInfo = instanceOptions.injectInfo;
    if (nextInjectInfo !== undefined) {
      if (typeof nextInjectInfo !== "object" || nextInjectInfo === null || Array.isArray(nextInjectInfo)) {
        throw new TypeError("Annil config \"instance.injectInfo\" must be an object.");
      }
      injectInfo = nextInjectInfo;
    }
  }

  let undefinedValue: UndefinedStoreValuePolicy = config.store.undefinedValue;
  const storeOptions = options.store;
  if (storeOptions !== undefined) {
    if (typeof storeOptions !== "object" || storeOptions === null || Array.isArray(storeOptions)) {
      throw new TypeError("Annil config \"store\" must be an object.");
    }

    for (const key of Object.keys(storeOptions)) {
      if (key !== "undefinedValue") {
        throw new TypeError(`Unknown Annil store config option "${key}".`);
      }
    }

    const nextUndefinedValue: unknown = storeOptions.undefinedValue;
    if (nextUndefinedValue !== undefined) {
      if (nextUndefinedValue !== "warn" && nextUndefinedValue !== "ignore") {
        throw new TypeError("Annil config \"store.undefinedValue\" must be \"warn\" or \"ignore\".");
      }
      undefinedValue = nextUndefinedValue;
    }
  }

  config = {
    ...config,
    instance: {
      ...config.instance,
      injectInfo,
    },
    store: {
      ...config.store,
      undefinedValue,
    },
  };
}

export function getAnnilConfig(): Readonly<AnnilConfig> {
  return config;
}

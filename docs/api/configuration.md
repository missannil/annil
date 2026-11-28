# configure

`configure` 是 Annil 的统一全局配置入口。配置按功能分组；每次调用只更新传入的选项，省略的功能组保持不变。

```ts
import { configure } from "annil";

configure({
  instance: {
    injectInfo: {
      options: {
        virtualHost: true,
        styleIsolation: "shared",
        multipleSlots: true,
        pureDataPattern: /^_/,
      },
    },
  },
  store: {
    undefinedValue: "ignore",
  },
});
```

建议在应用入口尽早调用，尤其是 `instance.injectInfo` 必须在任何组件或页面调用 `DefineComponent` 之前配置。配置更新不会回溯修改已经创建的组件或完成的 store 注册。

## 配置分组

### `instance.injectInfo`

全局注入配置，支持 `data`、`store`、`methods`、微信组件 `options` 和 `behaviors`，类型为 [`IInjectInfo`](./global-injection.md#typescript-类型增强)。传入时会替换整份注入信息；不传该字段则保留当前配置。

### `store.undefinedValue`

控制 store getter 首次返回 `undefined` 时是否打印警告：

| 配置值     | 行为               |
| ---------- | ------------------ |
| `"warn"`   | 默认值。打印警告。 |
| `"ignore"` | 不打印这条警告。   |

两种配置下，初始值为 `undefined` 的字段都不会加入 `setData`，也不会注册后续 reaction；之后 getter 即使返回了有效值，该字段也不会自动更新。此选项只控制警告，不改变注册逻辑。

## 配置扩展

后续配置应按功能加入新的分组。`configure` 对提供的分组做局部更新，调用方不必复制整份默认配置；各分组可明确规定自己的替换或合并语义。

这些是使用方的运行时设置，应在应用代码中调用 `configure`，而不是写入 Annil 或小程序的 `package.json`。

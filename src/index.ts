import { ChunkComponent } from "./api/ChunkComponent";
import { CustomComponent } from "./api/CustomComponent";
import { DefineComponent } from "./api/DefineComponent";
import type { IInjectInfo } from "./api/InstanceInject/injectInfo";
import { RootComponent } from "./api/RootComponent";
import { navigateBack, navigateTo, redirectTo } from "./api/wxSugar";
import { configure } from "./config";
import type { CreateComponentDoc } from "./types/CreateComponentDoc";
import type { DetailedType } from "./types/DetailedType";
import type { ExtendComponentType } from "./types/ExtendComponentType";
import { debounce, deepClone, deepEqual, isEmptyObject, nonNullable, throttle, typeEqual } from "./utils/_utils";
export type { AnnilConfig, AnnilConfigOptions, UndefinedStoreValuePolicy } from "./config";

export type {
  Bubbles,
  BubblesCapture,
  BubblesCaptureComposed,
  BubblesComposed,
  Capture,
  CaptureComposed,
  Composed,
  CustomEventsTags,
} from "./api/RootComponent/CustomEvents/CustomEventsTag";
export type { Vant, Wm } from "./thirdLib";

export type {
  CurrentTargetDataset,
  Dataset,
  Detail,
  Mark,
  TargetDataset,
  WMBaseEvent,
  WMCustomEvent,
} from "./types/OfficialTypeAlias";

export {
  ChunkComponent,
  configure,
  type CreateComponentDoc,
  CustomComponent,
  debounce,
  deepClone,
  deepEqual,
  DefineComponent,
  type DetailedType,
  type ExtendComponentType,
  type IInjectInfo,
  isEmptyObject,
  navigateBack,
  navigateTo,
  nonNullable,
  redirectTo,
  RootComponent,
  throttle,
  typeEqual,
};

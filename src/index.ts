import { ChunkComponent } from "./api/ChunkComponent";
import { CustomComponent } from "./api/CustomComponent";
import { DefineComponent } from "./api/DefineComponent";
import type { IInjectInfo } from "./api/InstanceInject/injectInfo";
import { RootComponent } from "./api/RootComponent";
import { navigateBack, navigateTo, redirectTo } from "./api/wxSugar";
import type { CreateComponentDoc } from "./types/CreateComponentDoc";
import type { DetailedType } from "./types/DetailedType";
import type { ExtendComponentType } from "./types/ExtendComponentType";
export { configure } from "./config";
export type { AnnilConfig, AnnilConfigOptions, UndefinedStoreValuePolicy } from "./config";
export * from "./utils/_utils";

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
  type CreateComponentDoc,
  CustomComponent,
  DefineComponent,
  type DetailedType,
  type ExtendComponentType,
  type IInjectInfo,
  navigateBack,
  navigateTo,
  redirectTo,
  RootComponent,
};

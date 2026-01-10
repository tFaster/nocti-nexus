import { InjectionToken, type Type } from "@angular/core";

export type WidgetLoader = () => Promise<Type<unknown>>;

export const WIDGET_REGISTRY = new InjectionToken<Record<string, WidgetLoader>>('WIDGET_REGISTRY');

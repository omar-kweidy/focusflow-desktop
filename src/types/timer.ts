export type TimerMode = "focus" | "break";
export type WidgetSize = "small" | "medium" | "large";

export interface TimerSettings {
    focusMinutes: number;
    breakMinutes: number;
    WidgetSize: WidgetSize;
}
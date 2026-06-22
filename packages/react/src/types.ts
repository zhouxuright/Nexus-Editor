import type {
  EditorAPI,
  EditorConfig
} from "@floatboat/nexus-core";
import type { CSSProperties, RefObject } from "react";

export type UseEditorConfig = Omit<EditorConfig, "container">;

export interface UseEditorResult {
  containerRef: RefObject<HTMLDivElement | null>;
  editor: EditorAPI | null;
}

export interface EditorProps extends UseEditorConfig {
  className?: string;
  style?: CSSProperties;
  onReady?: (editor: EditorAPI) => void;
}

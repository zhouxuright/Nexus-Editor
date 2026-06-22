import { createEditor } from "@floatboat/nexus-core";
import { onBeforeUnmount, onMounted, ref, shallowRef } from "vue";

import type { EditorProps, UseEditorConfig, UseEditorResult } from "./types";
import type { Ref } from "vue";

export function useEditor(config: UseEditorConfig): UseEditorResult {
  const containerRef = ref<HTMLDivElement | null>(null);
  const editor = shallowRef<ReturnType<typeof createEditor> | null>(null);

  onMounted(() => {
    if (!containerRef.value || editor.value) {
      return;
    }

    editor.value = createEditor({
      container: containerRef.value,
      ...config
    });
  });

  onBeforeUnmount(() => {
    editor.value?.destroy();
    editor.value = null;
  });

  return {
    containerRef,
    editor
  };
}

export function useEditorWithReady(props: EditorProps): {
  containerRef: Ref<HTMLDivElement | null>;
} {
  const containerRef = ref<HTMLDivElement | null>(null);
  const { onReady, ...editorConfig } = props;

  onMounted(() => {
    if (!containerRef.value) {
      return;
    }

    const instance = createEditor({
      container: containerRef.value,
      ...editorConfig
    });

    onReady?.(instance);

    onBeforeUnmount(() => {
      instance.destroy();
    });
  });

  return { containerRef };
}

import { createEditor } from "@floatboat/nexus-core";
import { useEffect, useRef, useState } from "react";

import type { EditorProps, UseEditorConfig, UseEditorResult } from "./types";
import type { RefObject } from "react";

export function useEditor(config: UseEditorConfig): UseEditorResult {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<ReturnType<typeof createEditor> | null>(null);
  const [editor, setEditor] = useState<ReturnType<typeof createEditor> | null>(null);
  const configRef = useRef(config);

  configRef.current = config;

  useEffect(() => {
    const container = containerRef.current;

    if (!container || editorRef.current) {
      return;
    }

    const instance = createEditor({
      container,
      ...configRef.current
    });

    editorRef.current = instance;
    setEditor(instance);

    return () => {
      instance.destroy();
      editorRef.current = null;
    };
  }, []);

  return {
    containerRef,
    editor
  };
}

export function useEditorWithReady(props: EditorProps): {
  containerRef: RefObject<HTMLDivElement | null>;
} {
  const { onReady, className, style, ...editorConfig } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<ReturnType<typeof createEditor> | null>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const container = containerRef.current;

    if (!container || editorRef.current) {
      return;
    }

    const instance = createEditor({
      container,
      ...editorConfig
    });

    editorRef.current = instance;
    onReadyRef.current?.(instance);

    return () => {
      instance.destroy();
      editorRef.current = null;
    };
  }, []);

  return { containerRef };
}

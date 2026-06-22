import { useEditorWithReady } from "./use-editor";

import type { EditorProps } from "./types";

export function Editor(props: EditorProps) {
  const { className, style, ...editorConfig } = props;
  const { containerRef } = useEditorWithReady(editorConfig as EditorProps);

  return <div ref={containerRef} className={className} style={style} />;
}

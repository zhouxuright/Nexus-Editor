import { defineComponent, h } from "vue";

import { useEditorWithReady } from "./use-editor";

import type { EditorProps } from "./types";

export const Editor = defineComponent({
  name: "NexusEditor",
  props: {
    initialValue: {
      type: String,
      required: false
    },
    class: {
      type: String,
      required: false
    },
    style: {
      type: [String, Object],
      required: false
    },
    onReady: {
      type: Function,
      required: false
    }
  },
  setup(props: EditorProps) {
    const { containerRef } = useEditorWithReady(props);

    return () => h("div", { ref: containerRef, class: props.class, style: props.style });
  }
});

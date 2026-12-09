/* A message with markup inside the sentence: the slots fill its placeholders, `p` the plain ones.
     <T :m="tr('settings.keysHint')" :p="{ site }"><template #link><a :href="…">…</a></template></T>
   The words stay one message in every language, whatever order they put the parts in. */
import { defineComponent, type PropType, type VNodeArrayChildren } from 'vue'
import { fill, resolve, type Message } from '.'

export const T = defineComponent({
  name: 'T',
  props: {
    m: { type: [String, Object] as PropType<Message>, required: true },
    p: { type: Object as PropType<Record<string, string | number>>, default: undefined },
  },
  setup(props, { slots }) {
    return () => {
      const parts = fill(resolve(props.m, props.p), props.p).split(/\{(\w+)\}/)
      const out: VNodeArrayChildren = []
      parts.forEach((part, i) => {
        if (i % 2 === 0) {
          if (part) out.push(part)
        } else out.push(slots[part]?.() ?? `{${part}}`)
      })
      return out
    }
  },
})

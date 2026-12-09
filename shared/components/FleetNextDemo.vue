<script setup>
  // Next.js code (left) and Aksel Studio's chat (right); each click scrolls and highlights both sides.
  import { computed, nextTick, onMounted, ref, watch } from 'vue'
  import { useSlideContext } from '@slidev/client'

  const { $clicks } = useSlideContext()

  const files = [
    {
      name: 'app/api/agent/route.ts',
      chip: 'virker',
      color: 'green',
      code: `const PROFIL = { kind: 'AgentProfile', name: 'studio-designer' }

export async function POST(req: Request) {
  const { navn, text } = await req.json()
  const obo = await requestOboToken(
    getToken(req)!, FLEET_AUDIENCE)
  const res = await fetch(FLEET + SESSIONS, {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${obo.token}\`,
      'Idempotency-Key': req.headers.get('Idempotency-Key')!,
    },
    body: JSON.stringify({
      kind: 'AgentSession',
      metadata: { name: navn },
      spec: { agentProfile: PROFIL, message: { text } },
    }),
  })
  return Response.json(await res.json(),
    { status: res.status })
}`,
    },
    {
      name: 'app/studio/chat.tsx',
      chip: 'strøm bygget',
      color: 'green',
      code: `'use client'
export function Chat({ navn }: { navn: string }) {
  useEffect(() => {
    const src = new EventSource(\`/api/agent/\${navn}/events\`)
    src.onmessage = (m) => {
      const e = JSON.parse(m.data)
      const on = (t: string) => e.type === t
      if (on('input.requested')) setRequest(e.data)
      if (on('message.completed')) addMessage(e.data)
      if (on('session.closed')) setClosed(e.data.reason)
    }
    return () => src.close()
  }, [navn])

  const approve = (id: string) =>
    fetch(\`/api/agent/\${navn}/decision/\${id}\`, {
      method: 'POST',
      headers: { 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify({ decision: 'approve' }),
    })

  return <AgentChat messages={messages} onSend={send}>
    {request && <ApprovalCard request={request}
      onApprove={approve} />}
  </AgentChat>
}`,
    },
  ]

  // click -> [file index, first line, last line] (1-based)
  const steps = [null, [0, 5, 18], [1, 4, 6], [1, 8, 8], [1, 15, 20], [1, 9, 9]]
  const step = computed(() => steps[Math.min($clicks.value, steps.length - 1)])

  const lines = files.flatMap((f, fi) => [
    { head: f, fi },
    ...f.code.split('\n').map((t, n) => ({ t, n: n + 1, fi })),
  ])
  const hl = (l) => step.value && !l.head && l.fi === step.value[0] && l.n >= step.value[1] && l.n <= step.value[2]

  const code = ref(null)
  const chat = ref(null)
  const link = ref(null)

  function sync(smooth = true) {
    nextTick(() => {
      const behavior = smooth ? 'smooth' : 'auto'
      const first = code.value?.querySelector('.hl')
      if (first) code.value.scrollTo({ top: first.offsetTop - 40, behavior })
      else code.value?.scrollTo({ top: 0, behavior })
      const t = chat.value?.querySelector('.insp')
      if (t) chat.value.scrollTo({ top: Math.max(0, t.offsetTop - 60), behavior })
      setTimeout(drawLink, smooth ? 450 : 0)
    })
  }

  function drawLink() {
    const root = code.value?.closest('.fnd')
    const a = code.value?.querySelector('.hl')
    const b = chat.value?.querySelector('.insp')
    if (!root || !a || !b) return (link.value = null)
    const r = root.getBoundingClientRect()
    const ra = a.getBoundingClientRect()
    const rb = b.getBoundingClientRect()
    const scale = r.width / root.offsetWidth || 1
    link.value = {
      x1: (code.value.getBoundingClientRect().right - r.left) / scale,
      y1: (ra.top + ra.height / 2 - r.top) / scale,
      x2: (rb.left - r.left) / scale - 6,
      y2: (rb.top + rb.height / 2 - r.top) / scale,
    }
  }

  watch($clicks, () => sync(true))
  onMounted(() => sync(false))
</script>

<template>
  <div class="fnd">
    <EditorWindow
      title="aksel-studio"
      :tabs="files.map((f) => ({ name: f.name.split('/').pop(), chip: f.chip, chipColor: f.color }))"
      :active="step ? step[0] : 0"
    >
      <div ref="code" class="fnd-code" @scroll="drawLink">
        <template v-for="(l, i) in lines" :key="i">
          <div v-if="l.head" class="fnd-file">{{ l.head.name }}</div>
          <div v-else class="fnd-line" :class="{ hl: hl(l), dim: step && !hl(l) }">
            <span class="fnd-n">{{ l.n }}</span><span class="fnd-t">{{ l.t || ' ' }}</span>
          </div>
        </template>
      </div>
    </EditorWindow>
    <BrowserWindow url="aksel-studio">
      <div ref="chat" class="fnd-chat" @scroll="drawLink">
        <p class="me">Lag en prototype av skjemaet.</p>
        <p v-if="$clicks >= 1" class="status" :class="{ insp: $clicks === 1 }">Agenten jobber …</p>
        <p v-if="$clicks >= 2" class="bot" :class="{ insp: $clicks === 2 }">Jeg bygger prototypen med Aksel-komponenter …</p>
        <div v-if="$clicks >= 3" class="card" :class="{ insp: $clicks === 3 || $clicks === 4 }">
          <b>Agenten vil lagre <span class="chip amber">kommer</span></b>
          <span>lagre_prototype</span>
          <span v-if="$clicks >= 4" class="done">Lagret</span>
          <span v-else class="btns"><u>Godkjenn</u> <u class="no">Avvis</u></span>
        </div>
        <p v-if="$clicks >= 5" class="bot" :class="{ insp: $clicks === 5 }">Prototypen er klar: tre sider.</p>
      </div>
    </BrowserWindow>
    <svg v-if="link" class="fnd-link" aria-hidden="true">
      <line :x1="link.x1" :y1="link.y1" :x2="link.x2" :y2="link.y2" />
    </svg>
  </div>
</template>

<style>
  .fnd { position: relative; display: grid; grid-template-columns: 1.6fr 1fr; gap: 2rem; max-width: 1160px; margin: 0 auto; }
  .fnd .editor-window, .fnd .browser-window { height: 20rem; }
  .fnd-code, .fnd-chat { height: 100%; overflow: auto; scrollbar-width: thin; scrollbar-color: #94a3b8 transparent; }
  .fnd-code { font-family: 'JetBrains Mono', monospace; font-size: 14px; line-height: 1.55; font-variant-ligatures: none; padding-bottom: 6rem; }
  .fnd-file { position: sticky; top: 0; z-index: 1; padding: 0.15rem 0.8rem; font-size: 11px; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
  .fnd-line { display: flex; white-space: pre; transition: background 0.4s, opacity 0.4s; }
  .fnd-line.dim { opacity: 0.45; }
  .fnd-line.hl { background: #fef9c3; }
  .fnd-n { flex: none; width: 2.6rem; padding-right: 0.8rem; text-align: right; color: #94a3b8; user-select: none; }
  .fnd-chat { display: flex; flex-direction: column; gap: 0.6rem; padding: 0.9rem; font-size: 0.85rem; }
  .fnd-chat p { margin: 0 !important; }
  .fnd-chat .me { align-self: flex-end; background: #e0ecff; border-radius: 10px; padding: 0.35rem 0.7rem; }
  .fnd-chat .bot { align-self: flex-start; background: #f1f5f9; border-radius: 10px; padding: 0.35rem 0.7rem; }
  .fnd-chat .status { align-self: flex-start; color: #475569; font-style: italic; padding: 0.3rem 0.6rem; }
  .fnd-chat .card { display: flex; flex-direction: column; gap: 0.25rem; border: 1px solid #f59e0b; background: #fffbeb; border-radius: 10px; padding: 0.5rem 0.75rem; }
  .fnd-chat .btns u { text-decoration: none; background: #1e40af; color: #fff; border-radius: 6px; padding: 0.1rem 0.6rem; font-size: 0.75rem; }
  .fnd-chat .btns u.no { background: #fff; color: #1e40af; border: 1px solid #1e40af; }
  .fnd-chat .done { color: #047857; font-weight: 600; }
  .fnd-chat .insp { outline: 2px dashed #2563eb; outline-offset: 3px; }
  .fnd-link { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
  .fnd-link line { stroke: #2563eb; stroke-width: 1.5; stroke-dasharray: 5 4; }
</style>

// `orca plugin test .` runs this in Node with the same runtime and checks Orca uses.
import { assert, mockHost, mount, test } from 'orca/testing'
import * as panel from './panel'
import {
  AGENT_OPTIONS,
  BOT_TEMPLATES,
  buildCreateCommand,
  buildMcpJson,
  buildMemoryMarkdown,
  buildSoulMarkdown,
  DEFAULT_SHOTAI_ENDPOINT,
  getTemplate,
  normalizeEndpoint,
  toBotSlug
} from './templates'

test('renders all 5 ShotAI bot templates and switches selection cleanly', async () => {
  const view = await mount(panel)
  assert.equal(BOT_TEMPLATES.length, 5)
  assert.ok(view.find({ text: 'ShotAI Bot Templates' }))

  for (const tpl of BOT_TEMPLATES) {
    const label = `${tpl.defaultName} (${tpl.priority})`
    assert.ok(view.find({ type: 'ListItem', label }), `missing ListItem ${label}`)
    await view.press({ type: 'ListItem', label })
    assert.ok(view.find({ type: 'Card', label: tpl.defaultName }), `missing Card ${tpl.defaultName}`)
  }

  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('customizes bot name, agent, endpoint and switches all 4 output tabs', async () => {
  const view = await mount(panel)
  await view.press({ type: 'ListItem', label: 'Shot Scout (P0)' })
  await view.type({ type: 'Input', label: 'Bot Name' }, 'My B-Roll Scout', { replace: true })
  await view.select({ type: 'Select', label: 'Agent Runtime' }, 'claude')
  await view.type({ type: 'Input', label: 'ShotAI MCP SSE URL' }, 'http://127.0.0.1:29999/sse', {
    replace: true
  })

  const cmdCode = view.find({ type: 'CodeView', label: 'Create bot command' })
  assert.ok(cmdCode)
  assert.ok(String(cmdCode.props.code).includes("--name 'My B-Roll Scout'"))
  assert.ok(String(cmdCode.props.code).includes("--agent 'claude'"))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'soul')
  const soulCode = view.find({ type: 'CodeView', label: 'SOUL.md' })
  assert.ok(soulCode)
  assert.ok(String(soulCode.props.code).includes('# My B-Roll Scout'))
  assert.ok(String(soulCode.props.code).includes('http://127.0.0.1:29999/sse'))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'memory')
  const memCode = view.find({ type: 'CodeView', label: 'MEMORY.md' })
  assert.ok(memCode)
  assert.ok(String(memCode.props.code).includes('http://127.0.0.1:29999/sse'))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'mcp')
  const mcpCode = view.find({ type: 'CodeView', label: '.mcp.json' })
  assert.ok(mcpCode)
  const parsed = JSON.parse(String(mcpCode.props.code))
  assert.equal(parsed.mcpServers.shotai.url, 'http://127.0.0.1:29999/sse')
  assert.equal(parsed.mcpServers.shotai.headers.Authorization, 'Bearer YOUR_SHOTAI_AUTH_TOKEN')

  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('exports files via files.saveAs and handles saved and cancelled states', async () => {
  const host = mockHost({
    results: {
      'files.saveAs': { status: 'saved' }
    }
  })
  const view = await mount(panel, { host })
  await view.press({ type: 'ListItem', label: 'Shot Scout (P0)' })
  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'command')
  await view.press({ type: 'Button', text: 'Save Script' })

  const saveCalls = host.callsOf('files.saveAs') as { suggestedName: string; data: string }[]
  assert.equal(saveCalls.length, 1)
  assert.equal(saveCalls[0].suggestedName, 'create-shot-scout.sh')
  assert.ok(saveCalls[0].data.includes('orca bot create --offer'))
  assert.ok(view.find({ text: 'Saved create-shot-scout.sh' }))

  host.respond('files.saveAs', { status: 'cancelled' })
  await view.press({ type: 'Button', text: 'Save Script' })
  assert.ok(view.find({ text: 'Cancelled saving create-shot-scout.sh' }))

  assert.deepEqual(host.refusals, [])
  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('handles edge cases, shell escaping, slug fallback, and sanitized tokens', () => {
  assert.equal(AGENT_OPTIONS.length, 4)
  assert.equal(normalizeEndpoint('   '), DEFAULT_SHOTAI_ENDPOINT)
  assert.equal(toBotSlug('  My Custom Bot!  ', 'shot-scout'), 'my-custom-bot')
  assert.equal(toBotSlug('中文找片助手', 'shot-scout'), 'shot-scout')
  assert.equal(getTemplate('non-existent').id, 'shot-scout')

  for (const tpl of BOT_TEMPLATES) {
    const cmd = buildCreateCommand(tpl, "Owner's Bot", 'codex')
    assert.ok(cmd.includes("'Owner'\\''s Bot'"))
    assert.ok(cmd.includes("--agent 'codex'"))

    const soul = buildSoulMarkdown(tpl, '', '')
    assert.ok(soul.includes(`# ${tpl.defaultName}`))
    assert.ok(soul.includes(DEFAULT_SHOTAI_ENDPOINT))

    const memory = buildMemoryMarkdown(tpl, '')
    assert.ok(memory.includes('# Memory'))

    const mcp = buildMcpJson('')
    const parsed = JSON.parse(mcp)
    assert.equal(parsed.mcpServers.shotai.type, 'sse')
    assert.equal(parsed.mcpServers.shotai.url, DEFAULT_SHOTAI_ENDPOINT)
    assert.equal(parsed.mcpServers.shotai.headers.Authorization, 'Bearer YOUR_SHOTAI_AUTH_TOKEN')
  }
})

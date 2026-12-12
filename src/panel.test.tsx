// `orca plugin test .` runs this in Node with the same runtime and checks Orca uses.
import { spawnSync } from 'node:child_process'
import { assert, mockHost, mount, test } from 'orca/testing'
import * as panel from './panel'
import {
  AGENT_OPTIONS,
  BOT_TEMPLATES,
  buildCreateCommand,
  buildMcpJson,
  buildMemoryMarkdown,
  buildPromptRecipesMarkdown,
  buildSetupScript,
  buildSoulMarkdown,
  DEFAULT_EXPORT_DIR,
  DEFAULT_SHOTAI_ENDPOINT,
  getTemplate,
  NLE_OPTIONS,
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

test('customizes workspace defaults and switches all 6 output tabs', async () => {
  const view = await mount(panel)
  await view.press({ type: 'ListItem', label: 'Shot Scout (P0)' })
  await view.type({ type: 'Input', label: 'Bot Name' }, 'My B-Roll Scout', { replace: true })
  await view.select({ type: 'Select', label: 'Agent Runtime' }, 'claude')
  await view.type({ type: 'Input', label: 'Default Collection' }, 'City & Lifestyle', { replace: true })
  await view.select({ type: 'Select', label: 'Preferred Export / NLE' }, 'fcpxml')
  await view.type({ type: 'Input', label: 'ShotAI MCP SSE URL' }, 'http://127.0.0.1:29999/sse', {
    replace: true
  })
  await view.type({ type: 'Input', label: 'Default Export Dir' }, '~/Exports/city-cut', {
    replace: true
  })

  // Default tab is 1-Step Setup
  const setupCode = view.find({ type: 'CodeView', label: '1-Step setup script' })
  assert.ok(setupCode)
  const scriptText = String(setupCode.props.code)
  assert.ok(scriptText.includes("BOT_SLUG='my-b-roll-scout'"))
  assert.ok(scriptText.includes('Default target ShotAI collection: City & Lifestyle.'))
  assert.ok(scriptText.includes('FCPXML (Final Cut Pro)'))
  assert.ok(scriptText.includes('chmod 600'))
  assert.ok(scriptText.includes('YOUR_SHOTAI_AUTH_TOKEN'))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'prompts')
  const promptCode = view.find({ type: 'CodeView', label: 'Golden-Hour B-Roll + Visual QA' })
  assert.ok(promptCode)
  assert.ok(String(promptCode.props.code).includes('City & Lifestyle'))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'command')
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
  assert.ok(String(memCode.props.code).includes('City & Lifestyle'))
  assert.ok(String(memCode.props.code).includes('~/Exports/city-cut'))

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'mcp')
  const mcpCode = view.find({ type: 'CodeView', label: '.mcp.json' })
  assert.ok(mcpCode)
  const parsed = JSON.parse(String(mcpCode.props.code))
  assert.equal(parsed.mcpServers.shotai.url, 'http://127.0.0.1:29999/sse')
  assert.equal(parsed.mcpServers.shotai.headers.Authorization, 'Bearer YOUR_SHOTAI_AUTH_TOKEN')

  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('exports setup script and prompts via files.saveAs and handles saved and cancelled states', async () => {
  const host = mockHost({
    results: {
      'files.saveAs': { status: 'saved' }
    }
  })
  const view = await mount(panel, { host })
  await view.press({ type: 'ListItem', label: 'Shot Scout (P0)' })
  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'setup')
  await view.press({ type: 'Button', text: 'Save Setup Script' })

  await view.select({ type: 'Tabs', label: 'Generated artifacts' }, 'prompts')
  await view.press({ type: 'Button', text: 'Save Prompts' })

  const saveCalls = host.callsOf('files.saveAs') as { suggestedName: string; data: string }[]
  assert.equal(saveCalls.length, 2)
  assert.equal(saveCalls[0].suggestedName, 'setup-shot-scout.sh')
  assert.ok(saveCalls[0].data.includes('#!/usr/bin/env bash'))
  assert.equal(saveCalls[1].suggestedName, 'shot-scout-prompts.md')
  assert.ok(saveCalls[1].data.includes('Ready-to-Use Prompt Recipes'))
  assert.ok(view.find({ text: 'Saved shot-scout-prompts.md' }))

  host.respond('files.saveAs', { status: 'cancelled' })
  await view.press({ type: 'Button', text: 'Save Prompts' })
  assert.ok(view.find({ text: 'Cancelled saving shot-scout-prompts.md' }))

  assert.deepEqual(host.refusals, [])
  assert.deepEqual(view.errors, [])
  await view.unmount()
})

test('handles edge cases, shell syntax validation, delimiter collisions, and sanitized tokens', () => {
  assert.equal(AGENT_OPTIONS.length, 4)
  assert.equal(NLE_OPTIONS.length, 5)
  assert.equal(normalizeEndpoint('   '), DEFAULT_SHOTAI_ENDPOINT)
  assert.equal(toBotSlug('  My Custom Bot!  ', 'shot-scout'), 'my-custom-bot')
  assert.equal(toBotSlug('中文找片助手', 'shot-scout'), 'shot-scout')
  assert.equal(getTemplate('non-existent').id, 'shot-scout')

  for (const tpl of BOT_TEMPLATES) {
    assert.equal(tpl.promptRecipes.length, 3, `${tpl.id} should ship 3 prompt recipes`)

    const cmd = buildCreateCommand(tpl, "Owner's Bot", 'codex')
    assert.ok(cmd.includes("'Owner'\\''s Bot'"))
    assert.ok(cmd.includes("--agent 'codex'"))

    const soul = buildSoulMarkdown(tpl, '', '')
    assert.ok(soul.includes(`# ${tpl.defaultName}`))
    assert.ok(soul.includes(DEFAULT_SHOTAI_ENDPOINT))

    const memory = buildMemoryMarkdown(tpl, '', { defaultCollection: 'Nature & Wildlife' })
    assert.ok(memory.includes('# Memory'))
    assert.ok(memory.includes('Nature & Wildlife'))
    assert.ok(memory.includes(DEFAULT_EXPORT_DIR))

    const prompts = buildPromptRecipesMarkdown(tpl, '', {
      defaultCollection: 'Nature & Wildlife',
      targetNle: 'otio',
      exportDir: '~/Exports/wild'
    })
    assert.ok(prompts.includes('Nature & Wildlife'))
    assert.ok(!prompts.includes('{{collection}}'))

    const script = buildSetupScript(tpl, "Owner's SHOTAI_SOUL_EOF Bot", 'codex', '', {
      defaultCollection: "Bob's Shots & B-Roll",
      targetNle: 'fcp7xml'
    })
    assert.ok(script.includes('SHOTAI_SOUL_EOF_1'), 'should avoid heredoc delimiter collision')
    assert.ok(script.includes('chmod 600'))
    assert.ok(script.includes('read -r -s'))

    // Validate generated bash syntax with bash -n
    const syntax = spawnSync('bash', ['-n'], { input: script, encoding: 'utf8' })
    assert.equal(syntax.status, 0, `bash -n failed for ${tpl.id}: ${syntax.stderr}`)

    const mcp = buildMcpJson('')
    const parsed = JSON.parse(mcp)
    assert.equal(parsed.mcpServers.shotai.type, 'sse')
    assert.equal(parsed.mcpServers.shotai.url, DEFAULT_SHOTAI_ENDPOINT)
    assert.equal(parsed.mcpServers.shotai.headers.Authorization, 'Bearer YOUR_SHOTAI_AUTH_TOKEN')
  }
})

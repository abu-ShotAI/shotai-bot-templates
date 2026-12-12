import {
  atom,
  Badge,
  Button,
  Callout,
  Card,
  CodeView,
  Collapsible,
  files,
  Grid,
  Heading,
  Input,
  KeyValue,
  List,
  ListItem,
  read,
  Row,
  Select,
  Separator,
  set,
  Stack,
  Tab,
  Tabs,
  Text
} from 'orca'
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
  renderPromptText,
  toBotSlug,
  type BotTemplateId
} from './templates'

const selectedId = atom<BotTemplateId>('shotai.selectedTemplate', 'shot-scout')
const customName = atom<string>('shotai.botName', 'Shot Scout')
const selectedAgent = atom<string>('shotai.agent', 'copilot')
const endpointUrl = atom<string>('shotai.endpoint', DEFAULT_SHOTAI_ENDPOINT)
const defaultCollection = atom<string>('shotai.defaultCollection', '')
const targetNle = atom<string>('shotai.targetNle', 'fcp7xml')
const exportDir = atom<string>('shotai.exportDir', DEFAULT_EXPORT_DIR)
const activeTab = atom<string>('shotai.activeTab', 'setup')
const saveNotice = atom<string>('shotai.saveNotice', '')

function selectTemplate(id: BotTemplateId): void {
  const next = getTemplate(id)
  set(selectedId, id)
  set(customName, next.defaultName)
  set(saveNotice, '')
}

async function saveOutput(suggestedName: string, mimeType: string, data: string): Promise<void> {
  try {
    const res = await files.saveAs({ suggestedName, mimeType, data })
    if (res.status === 'saved') {
      set(saveNotice, `Saved ${suggestedName}`)
    } else {
      set(saveNotice, `Cancelled saving ${suggestedName}`)
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    set(saveNotice, `Save failed: ${msg}`)
  }
}

export default function Panel() {
  const currentId = read(selectedId)
  const template = getTemplate(currentId)
  const botName = read(customName)
  const agent = read(selectedAgent)
  const endpoint = read(endpointUrl)
  const collection = read(defaultCollection)
  const nle = read(targetNle)
  const outDir = read(exportDir)
  const tab = read(activeTab)
  const notice = read(saveNotice)

  const configOptions = {
    defaultCollection: collection,
    targetNle: nle,
    exportDir: outDir
  }

  const slug = toBotSlug(botName, template.id)
  const createCmd = buildCreateCommand(template, botName, agent)
  const soulMd = buildSoulMarkdown(template, botName, endpoint)
  const memoryMd = buildMemoryMarkdown(template, endpoint, configOptions)
  const mcpJson = buildMcpJson(endpoint)
  const setupScript = buildSetupScript(template, botName, agent, endpoint, configOptions)
  const promptsMd = buildPromptRecipesMarkdown(template, botName, configOptions)

  return (
    <Stack gap="md">
      <Row justify="between" align="center">
        <Heading level={2}>ShotAI Bot Templates</Heading>
        <Badge tone={template.priorityTone}>{template.priority}</Badge>
      </Row>

      <Text muted size="xs">
        Pick a ShotAI local MCP workflow to generate a 1-step setup script, ready-to-use prompt recipes, SOUL.md, MEMORY.md, and sanitized .mcp.json.
      </Text>

      <List label="ShotAI bot templates">
        {BOT_TEMPLATES.map((item) => (
          <ListItem
            key={item.id}
            title={`${item.defaultName} (${item.priority})`}
            description={item.tagline}
            icon={item.icon}
            current={item.id === currentId}
            onPress={() => selectTemplate(item.id)}
          />
        ))}
      </List>

      <Separator />

      <Card title={template.defaultName} description={template.purpose}>
        <Stack gap="sm">
          <KeyValue
            label="Template overview"
            items={[
              { label: 'Template ID', value: template.id, code: true },
              { label: 'MCP Tools', value: template.tools.join(', '), code: true }
            ]}
          />
          <Grid columns={2} gap="sm">
            <Input
              label="Bot Name"
              value={botName}
              placeholder={template.defaultName}
              onChange={(value) => set(customName, value)}
            />
            <Select
              label="Agent Runtime"
              value={agent}
              options={AGENT_OPTIONS}
              onChange={(value) => set(selectedAgent, value)}
            />
          </Grid>
          <Grid columns={2} gap="sm">
            <Input
              label="Default Collection"
              value={collection}
              placeholder="e.g. City & Lifestyle"
              onChange={(value) => set(defaultCollection, value)}
            />
            <Select
              label="Preferred Export / NLE"
              value={nle}
              options={NLE_OPTIONS}
              onChange={(value) => set(targetNle, value)}
            />
          </Grid>
          <Grid columns={2} gap="sm">
            <Input
              label="ShotAI MCP SSE URL"
              value={endpoint}
              placeholder={DEFAULT_SHOTAI_ENDPOINT}
              onChange={(value) => set(endpointUrl, value)}
            />
            <Input
              label="Default Export Dir"
              value={outDir}
              placeholder={DEFAULT_EXPORT_DIR}
              onChange={(value) => set(exportDir, value)}
            />
          </Grid>
        </Stack>
      </Card>

      <Tabs label="Generated artifacts" value={tab} onChange={(value) => set(activeTab, value)}>
        <Tab value="setup" label="1-Step Setup" icon="zap">
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Writes SOUL.md, MEMORY.md, prompts securely for your token, and chmod 600 .mcp.json
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput(`setup-${slug}.sh`, 'text/x-shellscript', setupScript)}
              >
                Save Setup Script
              </Button>
            </Row>
            <CodeView code={setupScript} language="bash" label="1-Step setup script" wrap maxHeight="md" />
          </Stack>
        </Tab>

        <Tab value="prompts" label="Prompts" icon="lightbulb">
          <Stack gap="sm">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Daily prompt recipes tailored to your collection &amp; NLE settings
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput(`${slug}-prompts.md`, 'text/markdown', promptsMd)}
              >
                Save Prompts
              </Button>
            </Row>
            {template.promptRecipes.map((recipe, index) => (
              <Stack key={recipe.title} gap="xs">
                <Text size="xs" weight="semibold">
                  {index + 1}. {recipe.title}
                </Text>
                <CodeView
                  code={renderPromptText(recipe.prompt, configOptions)}
                  language="markdown"
                  label={recipe.title}
                  wrap
                  maxHeight="sm"
                />
              </Stack>
            ))}
          </Stack>
        </Tab>

        <Tab value="command" label="Create CLI" icon="terminal">
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Run inside an existing bot chat to open Orca&apos;s Create bot card
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput(`create-${slug}.sh`, 'text/x-shellscript', `${createCmd}\n`)}
              >
                Save Script
              </Button>
            </Row>
            <CodeView code={createCmd} language="bash" label="Create bot command" wrap maxHeight="md" />
          </Stack>
        </Tab>

        <Tab value="soul" label="SOUL.md" icon="file-text">
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Save to ~/.orca/bots/{slug}/SOUL.md
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput('SOUL.md', 'text/markdown', soulMd)}
              >
                Save SOUL.md
              </Button>
            </Row>
            <CodeView code={soulMd} language="markdown" label="SOUL.md" wrap maxHeight="md" />
          </Stack>
        </Tab>

        <Tab value="memory" label="MEMORY.md" icon="book">
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Save to ~/.orca/bots/{slug}/MEMORY.md
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput('MEMORY.md', 'text/markdown', memoryMd)}
              >
                Save MEMORY.md
              </Button>
            </Row>
            <CodeView code={memoryMd} language="markdown" label="MEMORY.md" wrap maxHeight="md" />
          </Stack>
        </Tab>

        <Tab value="mcp" label=".mcp.json" icon="plug">
          <Stack gap="xs">
            <Row justify="between" align="center">
              <Text size="xs" muted>
                Save to ~/.orca/bots/{slug}/.mcp.json and insert your token
              </Text>
              <Button
                size="xs"
                variant="outline"
                icon="download"
                onPress={() => saveOutput('.mcp.json', 'application/json', `${mcpJson}\n`)}
              >
                Save .mcp.json
              </Button>
            </Row>
            <CodeView code={mcpJson} language="json" label=".mcp.json" wrap maxHeight="md" />
          </Stack>
        </Tab>
      </Tabs>

      {notice ? (
        <Text size="xs" tone="accent">
          {notice}
        </Text>
      ) : null}

      <Callout tone="warning" title="Security & Single-Client Notice" icon="warning">
        Generated .mcp.json uses a YOUR_SHOTAI_AUTH_TOKEN placeholder—never commit real tokens. ShotAI 1.2.0 supports one local SSE client at a time (~/.orca/bots/{slug}/.mcp.json).
      </Callout>

      <Collapsible title="3-Step Quick Start" description="Connect local ShotAI MCP and verify">
        <Stack gap="xs">
          <Text size="xs">1. Open ShotAI -&gt; Settings -&gt; About -&gt; External Agents, enable MCP Server, and copy your Auth Token.</Text>
          <Text size="xs">2. Create the bot in Orca (via Create CLI), then save &amp; run setup-{slug}.sh to write SOUL.md, MEMORY.md, and chmod-600 .mcp.json in one step.</Text>
          <Text size="xs">3. Open the Prompts tab for ready-to-use workflows, or test read-only first: &quot;List all my ShotAI collections.&quot;</Text>
        </Stack>
      </Collapsible>
    </Stack>
  )
}

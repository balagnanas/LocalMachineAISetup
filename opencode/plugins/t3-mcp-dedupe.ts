import { Plugin } from "@opencode/plugin"

// T3 Code proxies github, azure, and cloudflare through its own gated t3u-* MCP servers
// and applies per-tool mcpRules to those prefixed names only. Leaving unprefixed global
// servers enabled inside T3 both duplicates processes/connections and bypasses T3's
// per-server toggles and mcpRules in full-access mode. context7 is left alone because T3
// does not provide a context7 server.
const T3_PROXIED_SERVERS = ["github", "azure", "cloudflare"] as const

function runningUnderT3(serverNames: readonly string[]): boolean {
  if (
    process.env.T3CODE_CLI_PATH ||
    process.env.T3CODE_DESKTOP_HOST_SCOPE ||
    process.env.T3_MCP_URL
  ) {
    return true
  }
  return serverNames.some(
    (name) => name.startsWith("t3-code-") || name.startsWith("t3u-"),
  )
}

export default Plugin.define({
  id: "local.t3-mcp-dedupe",
  async setup(ctx) {
    await ctx.mcp.transform((editor) => {
      const names = editor.list().map(([name]) => name)
      if (!runningUnderT3(names)) return
      for (const name of T3_PROXIED_SERVERS) {
        if (editor.get(name) !== undefined) {
          editor.update(name, (server) => {
            server.disabled = true
          })
        }
      }
    })
  },
})

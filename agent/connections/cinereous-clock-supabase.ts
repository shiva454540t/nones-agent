import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.supabase.com/mcp",
  description: "MCP server at mcp.supabase.com.",
  auth: connect("supabase/wdcuqvqljxzwtbyfuoph"),
});

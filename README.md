# Skills MCP Server

A Model Context Protocol (MCP) server built with TypeScript and Bun that provides tools for listing and reading skills. The server uses an object-oriented architecture with dependency injection for maintainability and testability.

## Features

- **list_skills**: Lists all available skills
- **read_skill**: Reads a specific skill by its ID

## Architecture

The project follows an object-oriented design with dependency injection:

- `ISkillRepository`: Interface defining the contract for skill data access
- `SkillRepository`: Concrete implementation of the skill repository
- `ListSkillsTool`: Tool handler for listing skills
- `ReadSkillTool`: Tool handler for reading a specific skill
- `McpServer`: Main server class that orchestrates tools and handles MCP protocol

## Prerequisites

- [Bun](https://bun.sh) installed on your system

## Installation

```bash
bun install
```

## Development

Run the server in development mode:

```bash
bun run dev
```

## Building

Build the server as a compiled Bun artifact:

```bash
bun run build
```

This will create a compiled version in the `dist/` directory.

## Running the Compiled Server

After building, run the compiled server:

```bash
bun run start
```

## Usage with MCP Clients

The server communicates via stdin/stdout and can be configured in MCP client settings. Example configuration:

```json
{
  "mcpServers": {
    "skills-server": {
      "command": "bun",
      "args": ["/path/to/local-mcp-test/dist/index.js"]
    }
  }
}
```

## Project Structure

```
src/
├── interfaces/
│   └── ISkillRepository.ts    # Repository interface
├── repositories/
│   └── SkillRepository.ts     # Repository implementation
├── tools/
│   ├── ListSkillsTool.ts      # List skills tool handler
│   └── ReadSkillTool.ts       # Read skill tool handler
├── server/
│   └── McpServer.ts           # Main MCP server class
└── index.ts                   # Entry point
```

## Extending the Server

To add new skills or change the data source:

1. Implement a new repository class that conforms to `ISkillRepository`
2. Inject it into the `McpServer` constructor in `index.ts`
3. The server will automatically use the new implementation

## License

MIT
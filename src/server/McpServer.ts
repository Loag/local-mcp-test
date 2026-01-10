import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { ListToolsRequestSchema, CallToolRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import type { ISkillRepository } from '../interfaces/ISkillRepository.js';
import { ListSkillsTool } from '../tools/ListSkillsTool.js';
import { ReadSkillTool } from '../tools/ReadSkillTool.js';

/**
 * MCP Server class with dependency injection
 */
export class McpServer {
  private server: Server;
  private listSkillsTool: ListSkillsTool;
  private readSkillTool: ReadSkillTool;

  constructor(
    private readonly skillRepository: ISkillRepository,
    private readonly serverName: string = 'skills-mcp-server',
    private readonly serverVersion: string = '1.0.0'
  ) {
    this.server = new Server(
      {
        name: this.serverName,
        version: this.serverVersion
      },
      {
        capabilities: {
          tools: {}
        }
      }
    );

    // Initialize tools with dependency injection
    this.listSkillsTool = new ListSkillsTool(this.skillRepository);
    this.readSkillTool = new ReadSkillTool(this.skillRepository);

    this.setupHandlers();
  }

  /**
   * Setup server handlers
   */
  private setupHandlers(): void {
    // List available tools
    this.server.setRequestHandler(
      ListToolsRequestSchema,
      async () => {
        return {
          tools: [
            this.listSkillsTool.getDefinition(),
            this.readSkillTool.getDefinition()
          ]
        };
      }
    );

    // Handle tool calls
    this.server.setRequestHandler(
      CallToolRequestSchema,
      async (request) => {
        const { name, arguments: args } = request.params;

        try {
          switch (name) {
            case 'list_skills':
              return await this.listSkillsTool.execute();

            case 'read_skill':
              if (!args || typeof args !== 'object' || !('skillId' in args)) {
                throw new Error('skillId is required');
              }
              return await this.readSkillTool.execute({
                skillId: args.skillId as string
              });

            default:
              throw new Error(`Unknown tool: ${name}`);
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error';
          return {
            content: [
              {
                type: 'text',
                text: `Error: ${errorMessage}`
              }
            ],
            isError: true
          };
        }
      }
    );
  }

  /**
   * Start the MCP server
   */
  async start(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('MCP Skills Server running on stdio');
  }
}

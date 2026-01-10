import type { ISkillRepository } from '../interfaces/ISkillRepository.js';
import type { Tool } from '@modelcontextprotocol/sdk/types.js';

/**
 * Tool handler for listing skills
 */
export class ListSkillsTool {
  constructor(private readonly skillRepository: ISkillRepository) {}

  /**
   * Get the tool definition
   */
  getDefinition(): Tool {
    return {
      name: 'list_skills',
      description: 'Lists all available skills',
      inputSchema: {
        type: 'object',
        properties: {},
        required: []
      }
    };
  }

  /**
   * Execute the list skills tool
   */
  async execute(): Promise<{ content: Array<{ type: 'text'; text: string }> }> {
    const skills = await this.skillRepository.listSkills();
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ skills }, null, 2)
        }
      ]
    };
  }
}

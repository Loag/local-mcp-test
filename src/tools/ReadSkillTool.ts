import type { ISkillRepository, Skill } from '../interfaces/ISkillRepository.js';
import type { Tool } from '@modelcontextprotocol/sdk/types.js';

/**
 * Tool handler for reading a specific skill
 */
export class ReadSkillTool {
  constructor(private readonly skillRepository: ISkillRepository) {}

  /**
   * Get the tool definition
   */
  getDefinition(): Tool {
    return {
      name: 'read_skill',
      description: 'Reads a specific skill by its ID',
      inputSchema: {
        type: 'object',
        properties: {
          skillId: {
            type: 'string',
            description: 'The identifier of the skill to read'
          }
        },
        required: ['skillId']
      }
    };
  }

  /**
   * Execute the read skill tool
   */
  async execute(args: { skillId: string }): Promise<{ content: Array<{ type: 'text'; text: string }> }> {
    const skill = await this.skillRepository.readSkill(args.skillId);
    if (!skill) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ error: `Skill with ID "${args.skillId}" not found` }, null, 2)
          }
        ]
      };
    }
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ skill }, null, 2)
        }
      ]
    };
  }
}

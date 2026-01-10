import type { ISkillRepository, Skill } from '../interfaces/ISkillRepository.js';

/**
 * Concrete implementation of skill repository
 * In-memory storage for demonstration purposes
 */
export class SkillRepository implements ISkillRepository {
  private skills: Map<string, Skill>;

  constructor(initialSkills?: Skill[]) {
    this.skills = new Map();
    
    // Initialize with default skills if provided
    if (initialSkills) {
      for (const skill of initialSkills) {
        this.skills.set(skill.id, skill);
      }
    } else {
      // Default sample skills
      this.initializeDefaultSkills();
    }
  }

  async listSkills(): Promise<string[]> {
    return Array.from(this.skills.keys());
  }

  async readSkill(skillId: string): Promise<Skill | null> {
    return this.skills.get(skillId) || null;
  }

  /**
   * Initialize with default sample skills
   */
  private initializeDefaultSkills(): void {
    const defaultSkills: Skill[] = [
      {
        id: 'typescript',
        name: 'TypeScript',
        description: 'TypeScript programming language skills',
        content: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static type definitions to JavaScript.'
      },
      {
        id: 'bun',
        name: 'Bun',
        description: 'Bun runtime and toolkit',
        content: 'Bun is a fast all-in-one JavaScript runtime, bundler, test runner, and package manager.'
      },
      {
        id: 'mcp',
        name: 'Model Context Protocol',
        description: 'MCP server development',
        content: 'The Model Context Protocol (MCP) is a protocol for connecting AI assistants to external data sources and tools.'
      }
    ];

    for (const skill of defaultSkills) {
      this.skills.set(skill.id, skill);
    }
  }
}

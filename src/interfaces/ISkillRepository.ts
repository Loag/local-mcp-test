/**
 * Interface for skill data repository
 */
export interface ISkillRepository {
  /**
   * Lists all available skills
   * @returns Array of skill identifiers
   */
  listSkills(): Promise<string[]>;

  /**
   * Reads a specific skill by ID
   * @param skillId The identifier of the skill to read
   * @returns The skill data or null if not found
   */
  readSkill(skillId: string): Promise<Skill | null>;
}

/**
 * Skill data structure
 */
export interface Skill {
  id: string;
  name: string;
  description: string;
  content: string;
}

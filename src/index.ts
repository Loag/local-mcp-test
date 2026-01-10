#!/usr/bin/env bun

import { SkillRepository } from './repositories/SkillRepository.js';
import { McpServer } from './server/McpServer.js';

/**
 * Main entry point for the MCP server
 * Uses dependency injection to wire up components
 */
async function main(): Promise<void> {
  // Create skill repository (can be swapped with different implementations)
  const skillRepository = new SkillRepository();

  // Create MCP server with injected repository
  const server = new McpServer(skillRepository);

  // Start the server
  await server.start();
}

// Run the server
main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

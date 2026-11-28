import { Developer } from './developer.interface.js';

export class Team {
  private readonly members = new Set<Developer>();

  addDeveloper(developer: Developer): void {
    this.members.add(developer);
  }

  removeDeveloper(developer: Developer): void {
    this.members.delete(developer);
  }

  getDeveloperCount(): number {
    return this.members.size;
  }

  createProject(): void {
    console.log(`[Team] Jamoa hajmi: ${this.members.size}`);
    for (const developer of this.members) {
      console.log('---');
      developer.develop();
      developer.test();
    }
  }
}

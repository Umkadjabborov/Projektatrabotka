import { Cms } from './cms.enum.js';

export class Website {
  constructor(
    private name: string | null = null,
    private cms: Cms | null = null,
    private price = 0,
  ) {}

  setName(name: string | null): this {
    this.name = name;
    return this;
  }

  setCms(cms: Cms | null): this {
    this.cms = cms;
    return this;
  }

  setPrice(price: number): this {
    this.price = price;
    return this;
  }

  getName(): string | null { return this.name; }
  getCms(): Cms | null { return this.cms; }
  getPrice(): number { return this.price; }

  toString(): string {
    return `Veb-sayt [nom=${this.name}, CMS=${this.cms}, narx=${this.price}]`;
  }
}

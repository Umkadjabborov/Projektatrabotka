import { Website } from './website.js';

export abstract class WebsiteBuilder {
  protected website: Website | null = null;

  createWebsite(): this {
    this.website = new Website();
    return this;
  }

  abstract buildName(): this;
  abstract buildCms(): this;
  abstract buildPrice(): this;

  getResult(): Website | null {
    return this.website;
  }

  protected requireWebsite(): Website {
    if (!this.website) throw new Error('Avval createWebsite() chaqirilishi kerak');
    return this.website;
  }
}

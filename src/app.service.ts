import { CACHE_MANAGER } from "@nestjs/cache-manager";
import { Inject, Injectable } from "@nestjs/common";
import type { Cache } from 'cache-manager';

@Injectable()
export class AppService {

  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache
  ) { }

  async getHello() {
    await this.cacheManager.set('cached_item', { key: 32 }, 10);
    await this.cacheManager.del('cached_item');
    await this.cacheManager.clear();
    const cachedItem = await this.cacheManager.get('cached_item');
    console.log(cachedItem);
    return "Hello World!";
  }
}

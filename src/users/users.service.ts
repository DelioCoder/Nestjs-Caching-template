import { Inject, Injectable } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { sleep } from 'src/sleep';

@Injectable()
export class UsersService {

  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache
  ) { }

  private users = [
    {
      id: '1',
      name: 'Albert',
    },
    {
      id: '2',
      name: 'Pepe',
    }
  ]

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  async findAll() {
    const key = 'users-find-all';
    const usersCached = await this.cacheManager.get(key);
    if(usersCached){
      return usersCached;
    }
    await sleep(3000);

    await this.cacheManager.set(key, this.users, 1000 * 10);

    return this.users;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}

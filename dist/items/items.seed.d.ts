import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
export declare class ItemsSeedService implements OnModuleInit {
    private itemsRepository;
    constructor(itemsRepository: Repository<Item>);
    onModuleInit(): Promise<void>;
}

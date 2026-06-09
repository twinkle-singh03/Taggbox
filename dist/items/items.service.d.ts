import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
export declare class ItemsService {
    private itemsRepository;
    constructor(itemsRepository: Repository<Item>);
    findAll(): Promise<Item[]>;
    findOne(id: number): Promise<Item>;
}

import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';

const SAMPLE_ITEMS: Partial<Item>[] = [
  {
    title: 'Social Wall Widget',
    description: 'Embed live social feeds on your website',
    category: 'Widget',
    price: 49.99,
  },
  {
    title: 'UGC Gallery',
    description: 'Collect and display user-generated content',
    category: 'Gallery',
    price: 79.99,
  },
  {
    title: 'Hashtag Campaign',
    description: 'Track and moderate hashtag campaigns',
    category: 'Campaign',
    price: 99.99,
  },
  {
    title: 'Review Aggregator',
    description: 'Showcase customer reviews from multiple platforms',
    category: 'Reviews',
    price: 59.99,
  },
  {
    title: 'Event Feed',
    description: 'Real-time social feed for live events',
    category: 'Events',
    price: 129.99,
  },
];

@Injectable()
export class ItemsSeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async onModuleInit() {
    const count = await this.itemsRepository.count();
    if (count === 0) {
      await this.itemsRepository.save(SAMPLE_ITEMS);
      console.log('Seeded sample items into database');
    }
  }
}

import { db } from '@/database/db';
import type { Category, TransactionType } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';

export interface CreateCategoryInput {
  name: string;
  type: Category['type'];
  icon: string;
  color: string;
}

export const categoriesService = {
  async getAll(): Promise<Category[]> {
    return db.categories.orderBy('order').toArray();
  },

  async getByType(type: TransactionType): Promise<Category[]> {
    const all = await db.categories.orderBy('order').toArray();
    return all.filter((c) => c.type === type || c.type === 'both');
  },

  async getById(id: string): Promise<Category | undefined> {
    return db.categories.get(id);
  },

  async create(input: CreateCategoryInput): Promise<Category> {
    const count = await db.categories.count();
    const category: Category = {
      id: generateId(),
      name: input.name,
      type: input.type,
      icon: input.icon,
      color: input.color,
      isDefault: false,
      order: count,
      createdAt: nowISO(),
    };
    await db.categories.add(category);
    return category;
  },

  async update(id: string, changes: Partial<Omit<Category, 'id' | 'createdAt' | 'isDefault'>>): Promise<void> {
    await db.categories.update(id, changes);
  },

  /** Returns false without deleting if the category is still referenced by any transaction. */
  async remove(id: string): Promise<{ deleted: boolean; reason?: string }> {
    const inUse = await db.transactions.where('categoryId').equals(id).count();
    if (inUse > 0) {
      return { deleted: false, reason: `Category is used by ${inUse} transaction(s).` };
    }
    await db.categories.delete(id);
    return { deleted: true };
  },
};

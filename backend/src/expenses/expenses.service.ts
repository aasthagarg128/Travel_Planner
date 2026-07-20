import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDto } from './dto/create-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(private readonly prisma: PrismaService) {}

  findAllForTrip(tripId: string) {
    return this.prisma.expense.findMany({ where: { tripId } });
  }

  create(tripId: string, dto: CreateExpenseDto) {
    return this.prisma.expense.create({ data: { ...dto, tripId } });
  }

  async remove(id: string) {
    const expense = await this.prisma.expense.findUnique({ where: { id } });
    if (!expense) throw new NotFoundException('Expense not found');
    await this.prisma.expense.delete({ where: { id } });
    return { id };
  }

  async summary(tripId: string) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    const expenses = await this.prisma.expense.findMany({ where: { tripId } });
    const byCategory: Record<string, number> = {};
    let total = 0;

    for (const expense of expenses) {
      const amount = Number(expense.amount);
      byCategory[expense.category] = (byCategory[expense.category] ?? 0) + amount;
      total += amount;
    }

    const budget = Number(trip.budget);
    return {
      budget,
      spent: total,
      remaining: budget - total,
      byCategory,
    };
  }
}

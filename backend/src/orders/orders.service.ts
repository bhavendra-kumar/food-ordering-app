import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput } from './dto/order.input';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrder(user: { id: string; country: 'INDIA' | 'AMERICA' }, input: CreateOrderInput) {
    if (!input.items || input.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const menuItems = await this.prisma.menuItem.findMany({
      where: { id: { in: input.items.map((item) => item.menuItemId) } },
      include: { restaurant: true },
    });

    if (menuItems.length !== input.items.length) {
      throw new NotFoundException('Some menu items were not found');
    }
    if (menuItems.some((item) => item.restaurant.country !== user.country)) {
      throw new ForbiddenException('You cannot order from another country');
    }

    const total = input.items.reduce((sum, item) => {
      const menuItem = menuItems.find((value) => value.id === item.menuItemId)!;
      return sum + menuItem.price * item.quantity;
    }, 0);

    return this.prisma.order.create({
      data: {
        userId: user.id,
        total,
        status: OrderStatus.PENDING,
        orderItems: {
          create: input.items.map((item) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
          })),
        },
      },
      include: { orderItems: true },
    });
  }

  async getMyOrders(user: { id: string; country: 'INDIA' | 'AMERICA' }) {
    return this.prisma.order.findMany({
      where: { userId: user.id },
      include: {
        orderItems: {
          include: {
            menuItem: { include: { restaurant: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    }).then((orders) => {
      for (const order of orders) {
        const isCrossCountry = order.orderItems.some(
          (item) => item.menuItem.restaurant.country !== user.country,
        );
        if (isCrossCountry) {
          throw new ForbiddenException('Found out-of-country order data');
        }
      }
      return orders;
    });
  }

  private async getOrderInUserCountry(orderId: string, user: { country: 'INDIA' | 'AMERICA' }) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { orderItems: { include: { menuItem: { include: { restaurant: true } } } } },
    });
    if (!order) throw new NotFoundException('Order not found');
    if (order.orderItems.some((item) => item.menuItem.restaurant.country !== user.country)) {
      throw new ForbiddenException('Order not accessible in your country');
    }
    return order;
  }

  async checkoutOrder(orderId: string, user: { country: 'INDIA' | 'AMERICA'; role: Role }) {
    await this.getOrderInUserCountry(orderId, user);
    return this.prisma.order.update({ where: { id: orderId }, data: { status: OrderStatus.PAID }, include: { orderItems: true } });
  }

  async cancelOrder(orderId: string, user: { country: 'INDIA' | 'AMERICA'; role: Role }) {
    await this.getOrderInUserCountry(orderId, user);
    return this.prisma.order.update({ where: { id: orderId }, data: { status: OrderStatus.CANCELLED }, include: { orderItems: true } });
  }
}

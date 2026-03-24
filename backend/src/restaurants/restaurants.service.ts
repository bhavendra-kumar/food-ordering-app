import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantsService {
  constructor(private readonly prisma: PrismaService) {}

  getRestaurantsByCountry(country: 'INDIA' | 'AMERICA') {
    return this.prisma.restaurant.findMany({
      where: { country },
      orderBy: { name: 'asc' },
    });
  }

  async getMenuItemsByRestaurant(restaurantId: string, country: 'INDIA' | 'AMERICA') {
    const restaurant = await this.prisma.restaurant.findUnique({ where: { id: restaurantId } });
    if (!restaurant || restaurant.country !== country) {
      throw new ForbiddenException('Restaurant is not accessible in your country');
    }
    return this.prisma.menuItem.findMany({
      where: { restaurantId },
      orderBy: { name: 'asc' },
    });
  }
}

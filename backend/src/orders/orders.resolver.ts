import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { OrderEntity } from './entities/order.entity';
import { CreateOrderInput } from './dto/order.input';
import { Role } from '@prisma/client';
import { Roles } from '../auth/roles.decorator';

@Resolver()
@UseGuards(GqlAuthGuard, RolesGuard)
export class OrdersResolver {
  constructor(private readonly ordersService: OrdersService) {}

  @Query(() => [OrderEntity])
  getMyOrders(@CurrentUser() user: { id: string; country: 'INDIA' | 'AMERICA' }) {
    return this.ordersService.getMyOrders(user);
  }

  @Mutation(() => OrderEntity)
  createOrder(
    @Args('input') input: CreateOrderInput,
    @CurrentUser() user: { id: string; country: 'INDIA' | 'AMERICA' },
  ) {
    return this.ordersService.createOrder(user, input);
  }

  @Roles(Role.ADMIN, Role.MANAGER)
  @Mutation(() => OrderEntity)
  checkoutOrder(
    @Args('orderId') orderId: string,
    @CurrentUser() user: { country: 'INDIA' | 'AMERICA'; role: Role },
  ) {
    return this.ordersService.checkoutOrder(orderId, user);
  }

  @Roles(Role.ADMIN, Role.MANAGER)
  @Mutation(() => OrderEntity)
  cancelOrder(
    @Args('orderId') orderId: string,
    @CurrentUser() user: { country: 'INDIA' | 'AMERICA'; role: Role },
  ) {
    return this.ordersService.cancelOrder(orderId, user);
  }
}

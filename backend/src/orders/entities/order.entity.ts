import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { OrderStatus } from '@prisma/client';

@ObjectType()
export class OrderItemEntity {
  @Field(() => ID)
  id!: string;
  @Field()
  menuItemId!: string;
  @Field(() => Int)
  quantity!: number;
}

@ObjectType()
export class OrderEntity {
  @Field(() => ID)
  id!: string;
  @Field()
  userId!: string;
  @Field()
  total!: number;
  @Field(() => OrderStatus)
  status!: OrderStatus;
  @Field(() => [OrderItemEntity])
  orderItems!: OrderItemEntity[];
}

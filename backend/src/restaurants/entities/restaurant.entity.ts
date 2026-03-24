import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Country } from '@prisma/client';

@ObjectType()
export class RestaurantEntity {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field(() => Country)
  country!: Country;
}

@ObjectType()
export class MenuItemEntity {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field()
  price!: number;

  @Field()
  restaurantId!: string;
}

import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PaymentMethodEntity {
  @Field(() => ID)
  id!: string;

  @Field()
  userId!: string;

  @Field()
  type!: string;
}

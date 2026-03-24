import { Field, InputType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class AddPaymentMethodInput {
  @Field()
  @IsString()
  type!: string;
}

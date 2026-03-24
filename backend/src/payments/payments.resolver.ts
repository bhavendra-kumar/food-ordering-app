import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentMethodEntity } from './entities/payment.entity';
import { AddPaymentMethodInput } from './dto/payment.input';
import { PaymentsService } from './payments.service';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
import { CurrentUser } from '../auth/current-user.decorator';

@Resolver()
@UseGuards(GqlAuthGuard, RolesGuard)
export class PaymentsResolver {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Roles(Role.ADMIN)
  @Mutation(() => PaymentMethodEntity)
  addPaymentMethod(
    @Args('input') input: AddPaymentMethodInput,
    @CurrentUser() user: { id: string },
  ) {
    return this.paymentsService.addPaymentMethod(user.id, input);
  }
}

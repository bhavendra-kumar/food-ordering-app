import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddPaymentMethodInput } from './dto/payment.input';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  addPaymentMethod(userId: string, input: AddPaymentMethodInput) {
    return this.prisma.paymentMethod.create({
      data: {
        userId,
        type: input.type,
      },
    });
  }
}

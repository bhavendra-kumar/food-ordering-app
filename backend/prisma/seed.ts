import { PrismaClient, Country, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.paymentMethod.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('Password123!', 10);

  const users = [
    { name: 'Admin India', email: 'admin.india@example.com', role: Role.ADMIN, country: Country.INDIA },
    { name: 'Admin America', email: 'admin.america@example.com', role: Role.ADMIN, country: Country.AMERICA },
    { name: 'Manager India', email: 'manager.india@example.com', role: Role.MANAGER, country: Country.INDIA },
    { name: 'Manager America', email: 'manager.america@example.com', role: Role.MANAGER, country: Country.AMERICA },
    { name: 'Member India', email: 'member.india@example.com', role: Role.MEMBER, country: Country.INDIA },
    { name: 'Member America', email: 'member.america@example.com', role: Role.MEMBER, country: Country.AMERICA },
  ];

  await prisma.user.createMany({
    data: users.map((user) => ({ ...user, password })),
  });

  const indiaRestaurant = await prisma.restaurant.create({
    data: { name: 'Spice Route', country: Country.INDIA },
  });
  const americaRestaurant = await prisma.restaurant.create({
    data: { name: 'Liberty Bites', country: Country.AMERICA },
  });

  await prisma.menuItem.createMany({
    data: [
      { name: 'Paneer Tikka', price: 8.99, restaurantId: indiaRestaurant.id },
      { name: 'Masala Dosa', price: 6.49, restaurantId: indiaRestaurant.id },
      { name: 'Butter Chicken', price: 11.99, restaurantId: indiaRestaurant.id },
      { name: 'Classic Burger', price: 9.49, restaurantId: americaRestaurant.id },
      { name: 'Caesar Salad', price: 7.99, restaurantId: americaRestaurant.id },
      { name: 'BBQ Wings', price: 10.99, restaurantId: americaRestaurant.id },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

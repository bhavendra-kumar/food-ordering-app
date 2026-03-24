import { Args, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { MenuItemEntity, RestaurantEntity } from './entities/restaurant.entity';

@Resolver()
@UseGuards(GqlAuthGuard)
export class RestaurantsResolver {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Query(() => [RestaurantEntity])
  getRestaurants(@CurrentUser() user: { country: 'INDIA' | 'AMERICA' }) {
    return this.restaurantsService.getRestaurantsByCountry(user.country);
  }

  @Query(() => [MenuItemEntity])
  getMenuItems(
    @Args('restaurantId') restaurantId: string,
    @CurrentUser() user: { country: 'INDIA' | 'AMERICA' },
  ) {
    return this.restaurantsService.getMenuItemsByRestaurant(restaurantId, user.country);
  }
}

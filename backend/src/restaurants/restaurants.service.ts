import { Injectable } from '@nestjs/common';
import { SearchRestaurantsDto } from './dto/search-restaurants.dto';

const MOCK_RESTAURANTS = [
  { id: 'mock-rest-1', name: 'Le Petit Bistro', cuisine: 'French', price: '$$$', rating: 4.5, openNow: true, dietary: ['vegetarian'] },
  { id: 'mock-rest-2', name: 'Green Leaf Kitchen', cuisine: 'Indian', price: '$$', rating: 4.3, openNow: true, dietary: ['vegetarian', 'vegan', 'jain'] },
  { id: 'mock-rest-3', name: 'Al Madina Grill', cuisine: 'Middle Eastern', price: '$$', rating: 4.7, openNow: false, dietary: ['halal'] },
];

@Injectable()
export class RestaurantsService {
  search(query: SearchRestaurantsDto) {
    return MOCK_RESTAURANTS.filter((r) => {
      if (query.cuisine && r.cuisine.toLowerCase() !== query.cuisine.toLowerCase()) return false;
      if (query.price && r.price !== query.price) return false;
      if (query.openNow !== undefined && r.openNow !== query.openNow) return false;
      if (query.dietary && !r.dietary.includes(query.dietary)) return false;
      return true;
    });
  }
}

import { faker } from '@faker-js/faker';

// Define the interface for strong typing
export interface RegistrationDetails {
  name: string;
  email: string;
  password: string;
  website: string;
  company: string;
  address1: string;
  city: string;
  address2: string;
  zipCode: string;
  state: string;
}
export function generateRegistrationDetails(): RegistrationDetails {
  return {
    name : faker.person.firstName(),
    email : faker.internet.email(), 
    password: faker.internet.password({ length: 12, memorable: false }), 
    website: faker.internet.url(),
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.streetAddress(),
    city: faker.location.city(),
    zipCode: faker.location.zipCode(),
    state: faker.location.zipCode(),
  };
}
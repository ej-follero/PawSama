// Comprehensive list of dog and cat breeds common in the Philippines
export interface Breed {
  id: string
  name: string
  category: 'dog' | 'cat'
  popular: boolean
}

export const breeds: Breed[] = [
  // Dogs - Popular in Philippines
  { id: 'aspin', name: 'Aspin (Asong Pinoy)', category: 'dog', popular: true },
  { id: 'shih-tzu', name: 'Shih Tzu', category: 'dog', popular: true },
  { id: 'golden-retriever', name: 'Golden Retriever', category: 'dog', popular: true },
  { id: 'labrador-retriever', name: 'Labrador Retriever', category: 'dog', popular: true },
  { id: 'chihuahua', name: 'Chihuahua', category: 'dog', popular: true },
  { id: 'pomeranian', name: 'Pomeranian', category: 'dog', popular: true },
  { id: 'poodle', name: 'Poodle', category: 'dog', popular: true },
  { id: 'yorkshire-terrier', name: 'Yorkshire Terrier', category: 'dog', popular: true },
  { id: 'beagle', name: 'Beagle', category: 'dog', popular: true },
  { id: 'dachshund', name: 'Dachshund', category: 'dog', popular: true },
  { id: 'bulldog', name: 'Bulldog', category: 'dog', popular: true },
  { id: 'french-bulldog', name: 'French Bulldog', category: 'dog', popular: true },
  { id: 'siberian-husky', name: 'Siberian Husky', category: 'dog', popular: true },
  { id: 'german-shepherd', name: 'German Shepherd', category: 'dog', popular: true },
  { id: 'rottweiler', name: 'Rottweiler', category: 'dog', popular: true },
  { id: 'pitbull', name: 'Pit Bull', category: 'dog', popular: true },
  { id: 'jack-russell', name: 'Jack Russell Terrier', category: 'dog', popular: true },
  { id: 'corgi', name: 'Corgi', category: 'dog', popular: true },
  { id: 'maltese', name: 'Maltese', category: 'dog', popular: true },
  { id: 'bichon-frise', name: 'Bichon Frise', category: 'dog', popular: true },
  { id: 'samoyed', name: 'Samoyed', category: 'dog', popular: false },
  { id: 'border-collie', name: 'Border Collie', category: 'dog', popular: false },
  { id: 'australian-shepherd', name: 'Australian Shepherd', category: 'dog', popular: false },
  { id: 'chow-chow', name: 'Chow Chow', category: 'dog', popular: false },
  { id: 'dalmatian', name: 'Dalmatian', category: 'dog', popular: false },
  { id: 'mixed-breed', name: 'Mixed Breed', category: 'dog', popular: true },
  
  // Cats - Popular in Philippines
  { id: 'puspin', name: 'Puspin (Pusang Pinoy)', category: 'cat', popular: true },
  { id: 'persian', name: 'Persian', category: 'cat', popular: true },
  { id: 'british-shorthair', name: 'British Shorthair', category: 'cat', popular: true },
  { id: 'maine-coon', name: 'Maine Coon', category: 'cat', popular: true },
  { id: 'ragdoll', name: 'Ragdoll', category: 'cat', popular: true },
  { id: 'siamese', name: 'Siamese', category: 'cat', popular: true },
  { id: 'scottish-fold', name: 'Scottish Fold', category: 'cat', popular: true },
  { id: 'american-shorthair', name: 'American Shorthair', category: 'cat', popular: false },
  { id: 'russian-blue', name: 'Russian Blue', category: 'cat', popular: false },
  { id: 'bengal', name: 'Bengal', category: 'cat', popular: false },
  { id: 'sphynx', name: 'Sphynx', category: 'cat', popular: false },
  { id: 'mixed-cat', name: 'Mixed Breed', category: 'cat', popular: true },
]

export function getBreedsByCategory(category: 'dog' | 'cat'): Breed[] {
  return breeds.filter((b) => b.category === category)
}

export function getPopularBreeds(category?: 'dog' | 'cat'): Breed[] {
  if (category) {
    return breeds.filter((b) => b.category === category && b.popular)
  }
  return breeds.filter((b) => b.popular)
}

export function getBreedById(id: string): Breed | undefined {
  return breeds.find((b) => b.id === id)
}

const { Firestore } = require('@google-cloud/firestore');

async function seed() {
  console.log('Seeding Firestore...');

  // The client library will automatically detect FIRESTORE_EMULATOR_HOST
  // from the environment variables in the Docker container.
  const db = new Firestore({
    projectId: process.env.PROJECT_ID || 'demo-project',
  });

  const products = [
    {
      id: '1',
      name: 'Vintage Typewriter',
      description: 'A classic manual typewriter in excellent condition.',
      picture: 'https://storage.googleapis.com/cymbal-superstore/typewriter.jpg',
      price: 129.99,
      quantity: 5,
      timestamp: Date.now() // Current time
    },
    {
      id: '2',
      name: 'Retro Film Camera',
      description: '35mm film camera with 50mm lens.',
      picture: 'https://storage.googleapis.com/cymbal-superstore/camera.jpg',
      price: 349.50,
      quantity: 12,
      timestamp: Date.now()
    },
    {
      id: '3',
      name: 'Antique Radio',
      description: 'Restored 1950s tabletop radio.',
      picture: 'https://storage.googleapis.com/cymbal-superstore/radio.jpg',
      price: 89.00,
      quantity: 3,
      timestamp: Date.now()
    }
  ];

  for (const product of products) {
    await db.collection('products').doc(product.id).set(product);
    console.log(`Added product: ${product.name}`);
  }
  console.log('Seeding complete.');
}

seed().catch(console.error);
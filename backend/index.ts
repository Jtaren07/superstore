import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Firestore } from '@google-cloud/firestore';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 8000;

// Initialize Firestore
// The client will automatically detect credentials from the environment
const db = new Firestore({
  projectId: process.env.PROJECT_ID || 'demo-project',
});

// --- Interfaces ---
interface CartItem {
  productId: string;
  quantity: number;
  name?: string;
  price?: number;
  picture?: string;
}

// --- Endpoints ---

// GET /newproducts - Retrieve products for the homepage
app.get('/newproducts', async (req: Request, res: Response) => {
  try {
    const productsRef = db.collection('products');
    const snapshot = await productsRef.get();
    
    if (snapshot.empty) {
      res.json([]);
      return;
    }

    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(products);
  } catch (error) {
    console.error('Error getting products:', error);
    res.status(500).send('Error retrieving products');
  }
});

// POST /login - Simple login that creates a user if they don't exist
app.post('/login', async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400).send('Email is required');
      return;
    }

    const usersRef = db.collection('users');
    const snapshot = await usersRef.where('email', '==', email).get();

    if (snapshot.empty) {
      // Register new user
      const newUser = {
        email,
        createdAt: new Date().toISOString()
      };
      const docRef = await usersRef.add(newUser);
      res.json({ id: docRef.id, ...newUser });
    } else {
      // Login existing user
      const doc = snapshot.docs[0];
      res.json({ id: doc.id, ...doc.data() });
    }
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).send('Error logging in');
  }
});

// GET /cart - Get user's cart
app.get('/cart', async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;
    if (!userId) {
      res.status(400).send('User ID is required');
      return;
    }

    const cartRef = db.collection('carts').doc(userId);
    const doc = await cartRef.get();

    if (!doc.exists) {
      res.json({ items: [] });
    } else {
      res.json(doc.data());
    }
  } catch (error) {
    console.error('Error getting cart:', error);
    res.status(500).send('Error retrieving cart');
  }
});

// POST /cart - Add item to cart
app.post('/cart', async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;
    
    if (!userId || !productId) {
      res.status(400).send('User ID and Product ID are required');
      return;
    }

    const qty = quantity || 1;
    const cartRef = db.collection('carts').doc(userId);
    const productRef = db.collection('products').doc(productId);

    // Use a transaction to ensure we read the latest product data and cart state
    await db.runTransaction(async (t) => {
      const productDoc = await t.get(productRef);
      if (!productDoc.exists) {
        throw new Error('Product not found');
      }
      const productData = productDoc.data();

      const cartDoc = await t.get(cartRef);
      let items: CartItem[] = [];
      
      if (cartDoc.exists) {
        items = cartDoc.data()?.items || [];
      }

      const existingItemIndex = items.findIndex(i => i.productId === productId);

      if (existingItemIndex > -1) {
        items[existingItemIndex].quantity += qty;
      } else {
        items.push({
          productId,
          quantity: qty,
          name: productData?.name,
          price: productData?.price,
          picture: productData?.picture
        });
      }

      t.set(cartRef, { items }, { merge: true });
    });

    const updatedCart = await cartRef.get();
    res.json(updatedCart.data());

  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).send(error instanceof Error ? error.message : 'Error updating cart');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export default app;
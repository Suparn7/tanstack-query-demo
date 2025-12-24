# 🚀 TanStack Query Demo

A visual, side-by-side comparison demonstrating the dramatic difference between traditional React data fetching and TanStack Query's smart caching approach.

## 🎯 Purpose

This demo is designed for a **30-40 second social media video** showcasing how TanStack Query reduces API calls by 70-80% through intelligent caching - perfect for real-world scenarios where data doesn't change frequently (like product catalogs).

## ✨ Features

- **Split-screen comparison**: Traditional approach vs TanStack Query
- **Real-time API counters**: Visual proof of request reduction
- **Interactive demo**: Click through products to see caching in action
- **Beautiful UI**: Modern design with gradients, glassmorphism, and smooth animations
- **Real API**: Uses DummyJSON products API for realistic data

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open your browser to the URL shown (usually `http://localhost:5173`)

## 📖 How to Use the Demo

1. **Initial Load**: Both sides fetch product data (counters increment)
2. **Click a product**: On both the left and right panels
3. **Click "Back to Products"**: 
   - ❌ **Left side**: Refetches the product list (counter increases)
   - ✅ **Right side**: Uses cached data (counter stays the same)
4. **Repeat**: Click through multiple products to see the difference grow
5. **Compare**: Check the API counters - left side will have 3-5x more calls!

## 🎬 Recording Your Video

See [PRESENTATION_SCRIPT.md](./PRESENTATION_SCRIPT.md) for:
- Complete 30-40 second script with timing
- What to say and when
- Recording tips and best practices
- Social media captions for different platforms

## 🏗️ Project Structure

```
src/
├── components/
│   ├── WithoutQuery.jsx    # Traditional useState + useEffect
│   ├── WithQuery.jsx        # TanStack Query with caching
│   └── ApiCounter.jsx       # Visual API call counter
├── utils/
│   └── api.js              # API utilities with call tracking
├── App.jsx                 # Main split-screen layout
├── main.jsx                # App entry with QueryClientProvider
└── index.css               # Beautiful modern styling
```

## 🔑 Key Concepts Demonstrated

### Without TanStack Query (Left Side)
- Manual state management with `useState`
- Manual loading/error states
- Refetches on every component mount
- No caching mechanism
- More API calls = slower UX + higher server costs

### With TanStack Query (Right Side)
- Automatic caching with `useQuery`
- Smart background refetching
- Stale-while-revalidate strategy
- Request deduplication
- Fewer API calls = instant UX + lower costs

## ⚙️ TanStack Query Configuration

```javascript
useQuery({
  queryKey: ['products'],
  queryFn: () => fetchProducts('with'),
  staleTime: 5 * 60 * 1000,  // Data fresh for 5 minutes
  gcTime: 10 * 60 * 1000,     // Cache for 10 minutes
})
```

- **staleTime**: How long data is considered fresh (no refetch needed)
- **gcTime**: How long unused data stays in cache
- **enabled**: Conditional fetching based on dependencies

## 📊 Expected Results

After clicking through 4-5 products:

| Metric | Without Query | With Query | Improvement |
|--------|--------------|------------|-------------|
| API Calls | 15-20 | 3-5 | **70-80% reduction** |
| Navigation Speed | Slow (loading) | Instant (cached) | **Much faster UX** |
| Code Complexity | High (manual) | Low (automatic) | **Simpler code** |

## 🎨 Customization

### Change the API
Edit `src/utils/api.js` to use a different API:
```javascript
export const fetchProducts = async (type = 'without') => {
  apiCallCounts[type]++;
  const response = await fetch('YOUR_API_URL');
  // ...
};
```

### Adjust Cache Times
Edit `src/components/WithQuery.jsx`:
```javascript
staleTime: 2 * 60 * 1000,  // 2 minutes instead of 5
gcTime: 5 * 60 * 1000,     // 5 minutes instead of 10
```

### Styling
All styles are in `src/index.css` - customize colors, animations, layout, etc.

## 🌐 API Used

This demo uses [DummyJSON](https://dummyjson.com/) - a free fake REST API for testing and prototyping.

- Products list: `https://dummyjson.com/products?limit=8`
- Single product: `https://dummyjson.com/products/{id}`

## 📱 Responsive Design

The demo is fully responsive and works on:
- Desktop (split-screen)
- Tablet (stacked panels)
- Mobile (single column)

## 🤝 Sharing This Demo

This project is perfect for:
- Social media tutorials (Twitter, LinkedIn, Instagram, TikTok)
- Blog post demonstrations
- Conference talks
- Teaching React best practices
- Portfolio projects

## 📚 Learn More

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)

## 💡 Tips for Your Video

1. **Start with the problem**: "Why fetch the same data over and over?"
2. **Show visual proof**: The API counters are your best friend
3. **Emphasize real-world context**: "Products don't change every second"
4. **End with impact**: "80% fewer API calls!"

## 🎯 Key Message

> In real-world applications, most data doesn't change frequently. TanStack Query's smart caching eliminates unnecessary API calls, resulting in faster user experiences and lower server costs - all with less code than the traditional approach.

---

**Built with ❤️ to demonstrate the power of TanStack Query**

Happy coding! 🚀

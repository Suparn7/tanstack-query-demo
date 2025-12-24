# TanStack Query Demo - Presentation Script

## Simple Explanation Script

### **What is TanStack Query?**

"TanStack Query is a library that helps manage data fetching in React applications. It automatically caches your data so you don't have to fetch the same information over and over again."

---

### **The Problem with Traditional Approach**

"Normally in React, when we fetch data using useState and useEffect, every time we navigate or go back to a page, it fetches the data again from the server - even if we just saw that exact same data a second ago."

---

### **How TanStack Query Helps**

"TanStack Query solves this by remembering the data you already fetched. When you go back to something you've already seen, it shows you the cached data instantly instead of making another API call. This makes your app faster and reduces unnecessary server requests."

---

### **Demo Walkthrough**

#### **Step 1: Show Initial Load**
*Point to the screen when it first loads*

"When the page loads, notice the API call counters at the top:
- Left side (Traditional): **2 API calls**
- Right side (TanStack Query): **1 API call**

Even from the start, TanStack Query is more efficient. The left side makes 2 calls because of how React's development mode works, but TanStack Query is smart enough to deduplicate that into just 1 call."

---

#### **Step 2: Click on a Product (Left Side)**
*Click on any product on the left panel*

"Now I'll click on a product on the left side using the traditional approach.
- Counter goes up by 1 (now at 3 total)
- Product details load"

---

#### **Step 3: Go Back (Left Side)**
*Click 'Back to Products' on the left*

"When I click 'Back to Products' on the left side:
- Counter goes up again (now at 4 total)
- It fetches the product list again, even though we just saw it!"

---

#### **Step 4: Click Same Product Again (Left Side)**
*Click the same product again on the left*

"If I click the same product again:
- Counter goes up (now at 5 total)
- It fetches the product details again, even though nothing changed!"

**Key Point:** "Every navigation makes a new API call. That's wasteful!"

---

#### **Step 5: Now Try the Right Side (TanStack Query)**
*Click on a product on the right panel*

"Now let's do the same thing on the right side with TanStack Query.
- Click a product → Counter goes up by 1 (now at 2 total)
- Product details load"

---

#### **Step 6: Go Back (Right Side)**
*Click 'Back to Products' on the right*

"When I click 'Back to Products':
- **Counter stays at 2** - no new API call!
- The product list appears instantly from cache"

---

#### **Step 7: Click Same Product Again (Right Side)**
*Click the same product on the right*

"If I click the same product again:
- **Counter stays at 2** - still no new API call!
- Product details appear instantly from cache"

**Key Point:** "TanStack Query remembers the data. No unnecessary API calls!"

---

### **Check the Console**

*Open browser DevTools → Console tab*

"If you look at the console, you can see the difference clearly:
- **Red messages** = Traditional approach making API calls
- **Green messages** = TanStack Query making API calls

Notice how the traditional approach keeps logging new calls, while TanStack Query only logs when it actually needs fresh data."

---

### **Check the Network Tab**

*Open browser DevTools → Network tab*

"In the Network tab, you can see the actual HTTP requests:
- Traditional approach: Multiple requests to the same endpoints
- TanStack Query: Fewer requests, using cached data

This means:
- Faster app for users
- Less load on your server
- Lower bandwidth usage"

---

### **How to Use TanStack Query (The Code)**

"To use TanStack Query, you just need to replace your useState and useEffect with useQuery. Here's what the configuration means:"

```javascript
useQuery({
  queryKey: ['products'],
  queryFn: () => fetchProducts('with'),
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
})
```

**Simple Explanation:**

- **queryKey: ['products']** 
  - "This is like a name tag for your data. TanStack Query uses this to identify and cache your products data."

- **queryFn: () => fetchProducts('with')**
  - "This is the function that actually fetches your data from the API. It's just your normal fetch function."

- **staleTime: 5 * 60 * 1000** (5 minutes)
  - "This tells TanStack Query: 'This data is fresh for 5 minutes. Don't refetch it during that time.' For product catalogs that don't change often, this is perfect."

- **gcTime: 10 * 60 * 1000** (10 minutes)
  - "This tells TanStack Query: 'Keep this data in memory for 10 minutes, even if nobody is using it right now.' So if someone comes back within 10 minutes, it's still there."

**In Simple Words:**
"TanStack Query remembers your data for 5 minutes and keeps it in memory for 10 minutes. During that time, it won't make unnecessary API calls - it'll just use what it already has."

---

### **Summary**


"So in summary:

**What is TanStack Query?**
A smart data fetching library for React that automatically caches your data.

**How does it help?**
- Reduces unnecessary API calls by 70-80%
- Makes your app feel faster with instant navigation
- Automatically manages cache for you

**How did it help here?**
- Traditional approach: 5+ API calls for simple navigation
- TanStack Query: 2 API calls total, rest served from cache

**The Result:**
Better performance, better user experience, and less server load - all with just a few lines of code!"

---

## Quick Demo Script (30 seconds)

"Let me show you why TanStack Query is better than traditional React data fetching.

On the left, I'm using useState and useEffect. Watch the counter as I navigate - every click makes a new API call. Click product, go back, click again - the counter keeps going up.

On the right, I'm using TanStack Query. Same navigation, but look - the counter barely moves! It's using cached data. Instant navigation, no unnecessary API calls.

The difference? Traditional approach made 5+ calls. TanStack Query made just 2. That's 60% fewer requests!

Better performance, better user experience. That's TanStack Query."

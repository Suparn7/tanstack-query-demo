// API utility with call tracking
let apiCallCounts = {
    without: 0,
    with: 0
};

export const resetCounters = () => {
    apiCallCounts = { without: 0, with: 0 };
};

export const getCounters = () => apiCallCounts;

// Fetch products from DummyJSON API
export const fetchProducts = async (type = 'without') => {
    apiCallCounts[type]++;

    const label = type === 'with' ? 'WITH QUERY' : 'WITHOUT QUERY';
    const timestamp = new Date().toLocaleTimeString();

    console.log(
        `%c${label}: Fetching products (Call #${apiCallCounts[type]})`,
        `color: ${type === 'with' ? '#2ed573' : '#ff4757'}; font-weight: bold; font-size: 12px;`,
        timestamp
    );

    const response = await fetch('https://dummyjson.com/products?limit=8');

    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }

    const data = await response.json();
    return data.products;
};

// Fetch single product
export const fetchProduct = async (id, type = 'without') => {
    apiCallCounts[type]++;

    const label = type === 'with' ? 'WITH QUERY' : 'WITHOUT QUERY';
    const timestamp = new Date().toLocaleTimeString();

    console.log(
        `%c${label}: Fetching product #${id} (Call #${apiCallCounts[type]})`,
        `color: ${type === 'with' ? '#2ed573' : '#ff4757'}; font-weight: bold; font-size: 12px;`,
        timestamp
    );

    const response = await fetch(`https://dummyjson.com/products/${id}`);

    if (!response.ok) {
        throw new Error('Failed to fetch product');
    }

    return response.json();
};

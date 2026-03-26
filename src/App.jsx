import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Menu from './Components/Menu';
import TopFood from './Components/TopFood';
import Cart from './Components/Cart';
import { food_list } from './assets/assets';
import Contact from './Components/Contact';
import SearchResults from './Components/SearchResults';
import SignIn from './Pages/SignIn';
import OrderSuccess from './Pages/OrderSuccess';
import FoodsOrder from './Pages/FoodsOrder';
import Profile from './Pages/Profile';
import Checkout from './Pages/Checkout';

const App = () => {
  const [userProfile, setUserProfile] = useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    const savedProfile = window.localStorage.getItem('tastytown-user-profile');

    if (!savedProfile) {
      return null;
    }

    try {
      return JSON.parse(savedProfile);
    } catch (error) {
      window.localStorage.removeItem('tastytown-user-profile');
      return null;
    }
  });
  const [cartItems, setCartItems] = useState({});
  const [activePage, setActivePage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderedItems, setOrderedItems] = useState([]);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [lastOrderDetails, setLastOrderDetails] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (userProfile) {
      window.localStorage.setItem(
        'tastytown-user-profile',
        JSON.stringify(userProfile)
      );
      return;
    }

    window.localStorage.removeItem('tastytown-user-profile');
  }, [userProfile]);

  const handleAddToCart = (itemId) => {
    setCartItems((current) => ({
      ...current,
      [itemId]: (current[itemId] || 0) + 1,
    }));
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems((current) => {
      const quantity = current[itemId] || 0;
      if (quantity <= 1) {
        const updated = { ...current };
        delete updated[itemId];
        return updated;
      }

      return {
        ...current,
        [itemId]: quantity - 1,
      };
    });
  };

  const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  const cartProducts = useMemo(
    () =>
      food_list
        .filter((item) => cartItems[item._id])
        .map((item) => ({
          ...item,
          quantity: cartItems[item._id],
        })),
    [cartItems]
  );

  const totalAmount = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return [];
    }

    const scoreItem = (item) => {
      const name = item.name.toLowerCase();
      const category = item.category.toLowerCase();
      const description = item.description.toLowerCase();

      if (name === query) return 100;
      if (name.startsWith(query)) return 90;
      if (category === query) return 80;
      if (category.startsWith(query)) return 70;
      if (name.includes(query)) return 60;
      if (category.includes(query)) return 50;
      if (description.includes(query)) return 40;
      return 0;
    };

    return food_list
      .map((item) => ({ ...item, score: scoreItem(item) }))
      .filter((item) => item.score > 0)
      .sort((left, right) => right.score - left.score || left.name.localeCompare(right.name))
      .slice(0, 9);
  }, [searchQuery]);

  const handleNavigate = (item) => {
    const sectionMap = {
      Home: 'home',
      Menu: 'menu',
      'Top Foods': 'top-foods',
      'Contact Us': 'contact-us',
    };

    const sectionId = sectionMap[item];
    if (!sectionId) {
      return;
    }

    setActivePage('home');

    window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleOrderNow = () => {
    if (cartProducts.length === 0) {
      return;
    }

    setCheckoutItems(cartProducts);
    setActivePage('checkout');
  };

  const handleOrderItem = (item) => {
    setCheckoutItems([{ ...item, quantity: 1 }]);
    setActivePage('checkout');
  };

  const handleSignIn = ({ fullName, email, password, rememberMe }) => {
    const trimmedName = fullName.trim();
    const name = trimmedName || 'Guest User';

    setUserProfile({
      fullName: name,
      email: email.trim(),
      phone: '+880 1700-000000',
      address: '12 Food Street, Dhaka',
      photo: null,
      password,
      rememberMe,
      memberSince: '2026',
    });
    setActivePage('profile');
  };

  const handleProfileSave = (updatedProfile) => {
    setUserProfile((current) => ({
      ...current,
      ...updatedProfile,
    }));
    setActivePage('profile');
  };

  const handlePlaceOrder = (orderDetails) => {
    if (checkoutItems.length === 0) {
      return;
    }

    setOrderedItems(checkoutItems);
    setLastOrderDetails(orderDetails);

    const isCartCheckout = checkoutItems.length > 1 || checkoutItems.some(
      (item) => cartItems[item._id]
    );

    if (isCartCheckout) {
      setCartItems((current) => {
        const updated = { ...current };
        checkoutItems.forEach((item) => {
          delete updated[item._id];
        });
        return updated;
      });
    }

    setCheckoutItems([]);
    setActivePage('order-success');
  };

  return (
    <div className="mx-auto min-h-screen max-w-7xl bg-black px-4 pt-24 text-white sm:px-6 sm:pt-28 lg:px-20">
      <Navbar
        activePage={activePage}
        cartCount={cartCount}
        onCartClick={() => setActivePage('cart')}
        onHomeClick={() => setActivePage('home')}
        onSignInClick={() => setActivePage('sign-in')}
        onProfileClick={() => setActivePage('profile')}
        onLogout={() => {
          setUserProfile(null);
          setActivePage('home');
        }}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        userProfile={userProfile}
      />

      {activePage === 'cart' ? (
        <Cart
          items={cartProducts}
          totalAmount={totalAmount}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onContinueShopping={() => setActivePage('home')}
          onOrderNow={handleOrderNow}
        />
      ) : activePage === 'sign-in' ? (
        <SignIn onBack={() => setActivePage('home')} onSignIn={handleSignIn} />
      ) : activePage === 'profile' ? (
        <Profile
          userProfile={userProfile}
          onBack={() => setActivePage('home')}
          onSave={handleProfileSave}
        />
      ) : activePage === 'checkout' ? (
        <Checkout
          items={checkoutItems}
          userProfile={userProfile}
          onBack={() => {
            setActivePage(checkoutItems.length > 1 ? 'cart' : 'foods-order');
          }}
          onPlaceOrder={handlePlaceOrder}
        />
      ) : activePage === 'foods-order' ? (
        <FoodsOrder
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onOrderItem={handleOrderItem}
        />
      ) : activePage === 'order-success' ? (
        <OrderSuccess
          orderedItems={orderedItems}
          orderDetails={lastOrderDetails}
          onBackHome={() => setActivePage('home')}
        />
      ) : (
        <>
          <SearchResults
            query={searchQuery}
            results={searchResults}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
          />
          <Hero
            onOrderNow={() => setActivePage('foods-order')}
            onExploreMenu={() => handleNavigate('Menu')}
          />
          <Menu />
          <TopFood
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onOrderItem={handleOrderItem}
          />
          <Contact/>
        </>
      )}
    </div>
  );
};

export default App;

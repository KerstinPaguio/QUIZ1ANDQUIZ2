import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import './App.css';
import CheckoutPage from './components/CheckoutPage';
import OurStoryPage from './components/OurStoryPage';
import OrderConfirmation from './components/OrderConfirmation';
import SizeGuide from './components/SizeGuide';
import ShoppingBag from './components/ShoppingBag';
import { CartProvider, useCart } from './context/CartContext';
import products from './data/products';
import formatPrice from './utils/formatPrice';

function ColorSelector({
  colors,
  selectedColor,
  onSelect,
  productName,
  compact = false,
}) {
  if (colors.length === 1) {
    return (
      <div className={`color-selector${compact ? ' compact' : ''}`}>
        <p className="detail-label">Color</p>
        <p className="selected-color-name">{colors[0].name}</p>
      </div>
    );
  }

  return (
    <div className={`color-selector${compact ? ' compact' : ''}`}>
      <div className="color-selector-label">
        <p className="detail-label">Color</p>
        <p className="selected-color-name">{selectedColor.name}</p>
      </div>
      <div
        className="color-swatches"
        role="group"
        aria-label={`Choose a color for ${productName}`}
      >
        {colors.map((color) => (
          <button
            aria-label={
              compact ? `${productName}: ${color.name}` : color.name
            }
            aria-pressed={selectedColor.name === color.name}
            className={`color-swatch${
              selectedColor.name === color.name ? ' is-selected' : ''
            }`}
            key={color.name}
            onClick={() => onSelect(color)}
            style={{ '--swatch-color': color.swatch }}
            title={color.name}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

function SizeSelector({ sizes, selectedSize, onSelect, onOpenGuide }) {
  if (sizes.length === 1) {
    return (
      <div className="size-selector single-size">
        <p className="detail-label">Size</p>
        <p className="selected-color-name">{sizes[0]}</p>
      </div>
    );
  }

  return (
    <div className="size-selector">
      <div className="size-selector-heading">
        <p className="detail-label">Size</p>
        <button
          className="text-link size-guide"
          onClick={onOpenGuide}
          type="button"
        >
          Size guide
        </button>
      </div>
      <div className="size-options" role="group" aria-label="Choose a size">
        {sizes.map((size) => (
          <button
            aria-pressed={selectedSize === size}
            className={`size-option${selectedSize === size ? ' is-selected' : ''}`}
            key={size}
            onClick={() => onSelect(size)}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  selectedColor,
  onSelectColor,
  onViewProduct,
}) {
  return (
    <article className="product-card">
      <button
        aria-label={`View ${product.name}`}
        className="product-card-image-button"
        onClick={() => onViewProduct(product)}
        type="button"
      >
        <img
          alt={`${product.name} in ${selectedColor.name}`}
          className="product-card-image"
          loading="lazy"
          src={selectedColor.image}
        />
        <span className="product-card-view">View piece <span>↗</span></span>
      </button>
      <div className="product-card-copy">
        <p className="product-card-category">{product.category}</p>
        <div className="product-card-title-row">
          <h3>{product.name}</h3>
          <span>{formatPrice(product.price, product.currency)}</span>
        </div>
        <ColorSelector
          colors={product.colors}
          compact
          onSelect={onSelectColor}
          productName={product.name}
          selectedColor={selectedColor}
        />
        <button
          className="product-card-details"
          onClick={() => onViewProduct(product)}
          type="button"
        >
          View product <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function Storefront({ onAddToBag }) {
  const location = useLocation();
  const navigate = useNavigate();
  const firstProduct = products[0];
  const [activeProductId, setActiveProductId] = useState(firstProduct.id);
  const [selectedColors, setSelectedColors] = useState(() =>
    Object.fromEntries(products.map((product) => [product.id, product.colors[0]])),
  );
  const [selectedSizes, setSelectedSizes] = useState(() =>
    Object.fromEntries(products.map((product) => [product.id, product.sizes[0]])),
  );
  const [screen, setScreen] = useState('collection');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(location.search).get('screen') === 'collection') {
      setScreen('collection');
    }
  }, [location.search]);

  const activeProduct =
    products.find((product) => product.id === activeProductId) || firstProduct;
  const selectedColor = selectedColors[activeProduct.id];
  const selectedSize = selectedSizes[activeProduct.id];

  function updateColor(productId, color) {
    setSelectedColors((currentColors) => ({
      ...currentColors,
      [productId]: color,
    }));
  }

  function viewProduct(product) {
    setActiveProductId(product.id);
    setScreen('product');
    navigate('/', { replace: true });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function showCollection() {
    setScreen('collection');
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  return (
    <>
      <main>
        {screen === 'collection' ? (
          <>
            <section aria-labelledby="collection-title" className="collection-hero">
              <div className="collection-hero-copy">
                <p className="eyebrow">Charlotte Folk · The latest edit</p>
                <h1 id="collection-title">Everyday pieces,<br />in every shade.</h1>
                <p>
                  Easy favorites, considered details, and colors that feel like
                  you.
                </p>
                <a className="hero-link" href="#collection-grid">
                  Explore the collection <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div aria-hidden="true" className="collection-hero-art">
                <span className="hero-art-circle hero-art-circle-large" />
                <span className="hero-art-circle hero-art-circle-small" />
                <span className="hero-art-caption">Folk<br />in color</span>
              </div>
            </section>

            <section
              aria-labelledby="collection-grid-title"
              className="collection-section container-fluid"
              id="collection-grid"
            >
              <div className="collection-heading">
                <div>
                  <p className="eyebrow">Find your next favorite</p>
                  <h2 id="collection-grid-title">The Charlotte Folk edit</h2>
                </div>
                <p className="collection-count">{products.length} pieces</p>
              </div>
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    onSelectColor={(color) => updateColor(product.id, color)}
                    onViewProduct={viewProduct}
                    product={product}
                    selectedColor={selectedColors[product.id]}
                  />
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <div className="breadcrumb container-fluid">
              <button className="breadcrumb-back" onClick={showCollection} type="button">
                Shop all
              </button>
              <span>/</span>
              <span>{activeProduct.category}</span>
              <span>/</span>
              <span>{activeProduct.name}</span>
            </div>

            <section
              aria-label={`${activeProduct.name} product details`}
              className="product-layout container-fluid"
              id="product"
            >
              <div className="product-image-wrap">
                <div className="product-image-frame">
                  <img
                    alt={`${activeProduct.name} in ${selectedColor.name}`}
                    className="product-image"
                    key={selectedColor.image}
                    src={selectedColor.image}
                  />
                  <span className="image-note">
                    {activeProduct.category} · Charlotte Folk
                  </span>
                </div>
                <p className="image-caption">
                  Designed for the in-between moments.
                </p>
              </div>

              <div className="product-details">
                <p className="eyebrow">{activeProduct.category}</p>
                <h1>{activeProduct.name}</h1>
                <p className="product-price">
                  {formatPrice(activeProduct.price, activeProduct.currency)}
                </p>
                <div className="product-divider" />
                <p className="product-description">{activeProduct.description}</p>

                <ColorSelector
                  colors={activeProduct.colors}
                  onSelect={(color) => updateColor(activeProduct.id, color)}
                  productName={activeProduct.name}
                  selectedColor={selectedColor}
                />
                <SizeSelector
                  onSelect={(size) =>
                    setSelectedSizes((currentSizes) => ({
                      ...currentSizes,
                      [activeProduct.id]: size,
                    }))
                  }
                  onOpenGuide={() => setIsSizeGuideOpen(true)}
                  selectedSize={selectedSize}
                  sizes={activeProduct.sizes}
                />
                <button
                  className="btn btn-dark add-to-bag"
                  onClick={() =>
                    onAddToBag({
                      productId: activeProduct.id,
                      name: activeProduct.name,
                      color: selectedColor.name,
                      size: selectedSize,
                      price: activeProduct.price,
                      currency: activeProduct.currency,
                      image: selectedColor.image,
                    })
                  }
                  type="button"
                >
                  Add to bag
                  <span>{formatPrice(activeProduct.price, activeProduct.currency)}</span>
                </button>
                <p className="delivery-note">
                  Complimentary delivery on orders over ₱3,000
                </p>

                <div className="product-details-note">
                  <p>Soft by nature. Considered in every detail.</p>
                  <p>Thoughtful pieces for your everyday rotation.</p>
                </div>
                <button
                  className="back-to-collection text-link"
                  onClick={showCollection}
                  type="button"
                >
                  ← Back to all pieces
                </button>
              </div>
            </section>
          </>
        )}

        <section aria-label="Charlotte Folk" className="brand-note" id="story">
          <p className="eyebrow">A little more considered</p>
          <h2>Pieces to feel good in, and feel like you.</h2>
          <p className="brand-note-copy">
            Charlotte Folk is about easy everyday pieces with thoughtful details
            and room for personal style. We believe getting dressed should feel
            comfortable, uncomplicated, and unmistakably you.
          </p>
          <Link onClick={showCollection} to="/?screen=collection">
            Explore the collection
          </Link>
        </section>
      </main>
      {isSizeGuideOpen && (
        <SizeGuide
          onClose={() => setIsSizeGuideOpen(false)}
          sizes={activeProduct.sizes}
        />
      )}
    </>
  );
}

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      A little color goes a long way <span>✳</span> Complimentary local delivery
      over ₱3,000
    </div>
  );
}

function SiteHeader({ onOpenBag }) {
  const { itemCount } = useCart();

  return (
    <header className="site-header container-fluid">
      <Link
        aria-label="Charlotte Folk home"
        className="wordmark"
        to="/?screen=collection"
      >
        charlotte folk<span>®</span>
      </Link>
      <nav aria-label="Main navigation" className="main-navigation">
        <Link to="/?screen=collection">Shop all</Link>
        <Link to="/our-story">Our story</Link>
      </nav>
      <button
        aria-label={`Open shopping bag, ${itemCount} items`}
        className="bag-trigger"
        onClick={onOpenBag}
        type="button"
      >
        Bag <span>({itemCount})</span>
      </button>
    </header>
  );
}

function AppRoutes() {
  const [isBagOpen, setIsBagOpen] = useState(false);
  const { addItem } = useCart();

  function addToBag(item) {
    addItem(item);
    setIsBagOpen(true);
  }

  return (
    <div className="storefront">
      <AnnouncementBar />
      <SiteHeader onOpenBag={() => setIsBagOpen(true)} />
      <Routes>
        <Route
          element={<Storefront onAddToBag={addToBag} />}
          path="/"
        />
        <Route element={<OurStoryPage />} path="/our-story" />
        <Route element={<CheckoutPage />} path="/checkout" />
        <Route
          element={<OrderConfirmation />}
          path="/order-confirmation/:orderNumber"
        />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
      {isBagOpen && <ShoppingBag onClose={() => setIsBagOpen(false)} />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;

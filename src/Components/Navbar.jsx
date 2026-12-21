import React, { useEffect, useState } from 'react';
import {
  Alert,AppBar,Box,Button,Card,CardContent,CardMedia,Container,CssBaseline,IconButton,InputBase,Link,Snackbar,Stack,ThemeProvider,Toolbar,Typography,createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import Favorite from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: {
    primary: { main: '#72533b', dark: '#59412f' },
    secondary: { main: '#e6ebdf' },
    background: { default: '#f1f4ef', paper: '#fffdf8' },
    text: { primary: '#403a33', secondary: '#59645e' },
  },
  shape: { borderRadius: 12 },
});

const image = (id, width = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const playIdeas = [
  {
    number: '01', label: 'THINK & BUILD', title: 'Little problem-solvers',
    copy: 'Blocks and construction play help turn big ideas into hands-on discoveries. Children can experiment, rebuild and find their own solutions at their own pace.',
    image: image(3933279, 1000), alt: 'Toddler focused on stacking wooden blocks at home',
  },
  {
    number: '02', label: 'MAKE & IMAGINE', title: 'Creative afternoons',
    copy: 'Open-ended art and pretend play leave plenty of room for their own stories. Simple materials invite children to make, explore and proudly share something that is theirs.',
    image: image(7144426, 1000), alt: 'Children making colourful arts and crafts together',
  },
  {
    number: '03', label: 'PLAY TOGETHER', title: 'Small wins, shared smiles',
    copy: 'Puzzles and simple games bring focus, patience and family time together. The best part is celebrating each little discovery along the way.',
    image: image(8763035, 1000), alt: 'Children sharing puzzle and wooden toy play on a rug',
  },
];

const shopProducts = [
  { name: 'Wooden Rainbow Stacker', price: 899, oldPrice: 1099, badge: 'Bestseller', category: 'CREATIVE PLAY · AGES 2+', image: image(35230776), alt: 'Colourful wooden educational toys ready for imaginative play' },
  { name: 'Classic Building Blocks', price: 699, badge: 'Popular', category: 'BUILDING · AGES 3+', image: image(8289844), alt: 'Colourful building blocks and toy vehicles' },
  { name: 'Little Explorer Puzzle', price: 549, category: 'PUZZLES · AGES 4+', image: image(31246987), alt: 'Child exploring a colourful puzzle toy' },
  { name: 'Cuddly Teddy Bear', price: 499, category: 'SOFT TOYS · ALL AGES', image: image(3661355), alt: 'Soft cuddly plush toy for quiet play' },
  { name: 'Family Puzzle Game', price: 599, badge: 'Play together', category: 'GAMES · AGES 4+', image: image(8654234), alt: 'Child fitting colourful puzzle pieces together' },
  { name: 'Pretend Play Kitchen Set', price: 799, category: 'IMAGINATIVE PLAY · AGES 3+', image: image(19230226), alt: 'Child enjoying imaginative play in a toy kitchen' },
  { name: 'Wooden Alphabet Blocks', price: 649, badge: 'Learning favourite', category: 'BUILDING · AGES 3+', image: image(9196727), alt: 'Child playing with wooden alphabet blocks' },
  { name: 'Creative Craft Kit', price: 749, category: 'MAKE & CREATE · AGES 4+', image: image(29318483), alt: 'Children making colourful crafts during creative play' },
];

const newProducts = [
  { name: 'Rainbow Stacking Rings', price: 599, badge: 'New', category: 'EARLY LEARNING · AGES 2+', image: image(9328014), alt: 'Toddler exploring colourful magnetic learning toys' },
  { name: 'Creative Play Kit', price: 749, badge: 'New', category: 'MAKE & CREATE · AGES 4+', image: image(29318483), alt: 'Children painting and making crafts outdoors' },
  { name: 'Woodland Puzzle Set', price: 649, badge: 'New', category: 'PUZZLES · AGES 4+', image: image(6692927), alt: 'Colourful wooden geometric puzzle pieces' },
  { name: 'Little Builder Box', price: 899, badge: 'New', category: 'BUILDING · AGES 3+', image: image(13416115), alt: 'Young child building a colourful tower with blocks' },
];

const bestProducts = [
  { name: 'Cuddly Teddy Bear', price: 499, badge: 'Bestseller', category: 'SOFT TOYS · ALL AGES', image: image(3661355), alt: 'Soft cuddly plush toy' },
  { name: 'Classic Building Blocks', price: 699, badge: 'Bestseller', category: 'BUILDING · AGES 3+', image: image(9196727), alt: 'Child playing with wooden word blocks' },
  { name: 'Family Puzzle Game', price: 549, badge: 'Bestseller', category: 'GAMES · AGES 4+', image: image(8654234), alt: 'Child fitting colourful puzzle pieces together' },
  { name: 'Little Pretend Play Set', price: 799, badge: 'Bestseller', category: 'IMAGINATIVE PLAY · AGES 3+', image: image(19230226), alt: 'Child playing in a colourful toy kitchen' },
];

const ages = [
  { years: '0–2 YEARS', title: 'First discoveries', description: 'Soft textures, gentle sounds & safe-to-explore shapes', image: image(3933279, 900), alt: 'Baby playing with a toy' },
  { years: '3–5 YEARS', title: 'Curious creators', description: 'Make-believe, building and hands-on learning', image: image(19230226, 900), alt: 'Young child playing pretend' },
  { years: '6–8 YEARS', title: 'Big ideas, growing skills', description: 'Puzzles, projects and games to share', image: image(8763035, 900), alt: 'Children playing together' },
];

const allProducts = [...new Map([...shopProducts, ...newProducts, ...bestProducts].map((product) => [product.name, product])).values()];

const navItems = [
  ['Home', '/'], ['Shop All', '#shop'], ['Categories', '#categories'],
  ['New Arrivals', '#new-arrivals'], ['Offers', '#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

function SiteHeader({ onSearchChange }) {
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('search') || '');
  const [searchOpen, setSearchOpen] = useState(false);
  const suggestions = query.trim() ? allProducts.filter((product) => `${product.name} ${product.category} ${product.badge || ''}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6) : [];
  function chooseSearch(value) {
    const params = new URLSearchParams({ search: value.trim() });
    window.location.assign(`/?${params.toString()}#search-match`);
  }
  function search(event) {
    event.preventDefault();
    if (!query.trim()) return;
    chooseSearch(query);
  }

  const actionSx = {
    display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728',
    fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none',
    '&:hover': { color: '#72533b', textDecoration: 'underline' },
    '& .MuiSvgIcon-root': { fontSize: 20 },
  };

  return (
    <Box component="header">
      <Box sx={{ px: 2, py: 0.75, bgcolor: '#514638', color: '#fffaf2', textAlign: 'center', fontSize: 13, fontWeight: 800 }}>
        Free Shipping on Orders Above ₹999 | Extra 10% Off on Your First Order - Use Code: JOY10
      </Box>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fffdf8', color: '#403a33' }}>
        <Container maxWidth="xl" disableGutters>
          <Toolbar sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px minmax(260px,1fr) auto' }, gap: { xs: 1.25, md: 2.5 }, px: { xs: 2, md: 4.5 }, py: { xs: 1.5, md: 1.875 } }}>
            <Link href="/" underline="none" sx={{ color: '#72533b', fontWeight: 900, fontSize: { xs: 27, md: 32 }, justifySelf: { xs: 'center', md: 'start' } }}>Little Joy</Link>
            <Box component="form" role="search" onSubmit={search} sx={{ position: 'relative', display: 'flex', gap: 1, width: '100%', maxWidth: 600, minWidth: 0, justifySelf: 'center', gridRow: { xs: 2, md: 'auto' }, gridColumn: { xs: 1, md: 2 } }}>
              <InputBase value={query} onFocus={() => setSearchOpen(true)} onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); onSearchChange?.(e.target.value); }} placeholder="Search for toys, games, puzzles..." inputProps={{ 'aria-label': 'Search toys, games, and puzzles', 'aria-expanded': searchOpen && suggestions.length > 0, 'aria-controls': 'toy-search-suggestions', role: 'combobox', autoComplete: 'off' }} sx={{ flex: 1, minWidth: 0, height: 46, px: 1.5, border: '1px solid #cbdcd2', borderRadius: 2, bgcolor: '#fff', '& input': { p: 0, fontSize: 14 }, '&:focus-within': { borderColor: '#72533b', boxShadow: `0 0 0 2px ${alpha('#72533b', 0.14)}` } }} />
              {searchOpen && query.trim() && <Box id="toy-search-suggestions" role="listbox" sx={{ position: 'absolute', zIndex: 20, top: 'calc(100% + 6px)', left: 0, right: { xs: 52, sm: 78 }, maxHeight: 320, overflowY: 'auto', bgcolor: '#fffdf8', border: '1px solid #d9e2da', borderRadius: 2, boxShadow: '0 12px 28px #403a3320' }}>
                {suggestions.length ? suggestions.map((product) => <Button key={product.name} role="option" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSearch(product.name)} sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', px: 1.5, py: 1, color: '#493728', textAlign: 'left', textTransform: 'none', borderRadius: 0, '&:hover': { bgcolor: '#e6ebdf' } }}><Box sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</Box></Button>) : <Typography sx={{ px: 1.5, py: 1.25, color: '#59645e', fontSize: 14 }}>No related toys found.</Typography>}
              </Box>}
              <Button type="submit" variant="contained" startIcon={<Search />} sx={{ minWidth: 0, px: 2, bgcolor: '#72533b', color: '#fffaf2', textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Search</Box></Button>
            </Box>
            <Stack component="nav" aria-label="Account links" direction="row" spacing={{ xs: 2, sm: 2.5 }} sx={{ justifyContent: { xs: 'center', md: 'flex-end' }, gridRow: { xs: 3, md: 'auto' }, gridColumn: { xs: 1, md: 3 } }}>
              <Link href="/login" sx={actionSx}><AccountCircleOutlined /><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Login</Box></Link>
              <Link href="/wishlist" sx={actionSx}><FavoriteBorder /><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Wishlist</Box></Link>
              <Link href="/cart" sx={actionSx}><ShoppingCartOutlined /><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Cart</Box></Link>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="nav" aria-label="Main navigation" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: { xs: '4px 10px', md: '4px 24px' }, px: 1.5, py: { xs: 1, md: 1.75 }, bgcolor: '#e6ebdf', borderBlock: '1px solid #d3ddcd' }}>
        {navItems.map(([label, href]) => <Link key={label} href={href} underline="none" sx={{ px: { xs: 0.5, md: 0 }, color: '#3f5140', fontSize: { xs: 12, sm: 14 }, fontWeight: 800, whiteSpace: 'nowrap', '&:hover': { color: '#76543a', textDecoration: 'underline' } }}>{label}</Link>)}
      </Box>
    </Box>
  );
}

function productMatchesSearch(product, query) {
  if (!query) return false;
  return `${product.name} ${product.category} ${product.badge || ''}`.toLowerCase().includes(query.toLowerCase());
}

function highlightedName(name, query) {
  if (!query) return name;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return name.split(new RegExp(`(${escaped})`, 'ig')).map((part, index) =>
    part.toLowerCase() === query.toLowerCase()
      ? <Box component="span" key={`${part}-${index}`} sx={{ px: 0.25, borderRadius: 0.5, bgcolor: '#f4d982', color: '#403a33' }}>{part}</Box>
      : part
  );
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Box sx={{ mb: 3, maxWidth: 760, mx: 'auto', textAlign: 'center' }}>

      {eyebrow && <Typography sx={styles.eyebrow}>{eyebrow}</Typography>}
      <Typography id={id} component="h2" sx={styles.h2}>{title}</Typography>
      {description && <Typography sx={{ color: '#59645e', lineHeight: 1.7 }}>{description}</Typography>}
    </Box>
  );
}

function ProductSection({ id, title, description, eyebrow, products, onAdd, wishlist, onWishlist, searchTerm }) {
  return (
    <Box component="section" id={id} sx={styles.section}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <Box id={`${id}-carousel`} sx={styles.productGrid}>
        {products.map((product) => {
          const saved = wishlist.some((item) => item.name === product.name);
          return (
            <Card key={product.name} component="article" sx={{ ...styles.productCard, ...(productMatchesSearch(product, searchTerm) ? { border: '2px solid #b78336', boxShadow: '0 0 0 3px #f4d98266' } : {}) }}>
              {product.badge && <Box sx={styles.badge}>{product.badge}</Box>}
              <IconButton aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => onWishlist(product)} sx={styles.wishlistButton}>
                {saved ? <Favorite /> : <FavoriteBorder />}
              </IconButton>
              <CardMedia component="img" image={product.image} alt={product.alt} sx={{ height: 220, objectFit: 'cover' }} />
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Typography sx={styles.category}>{product.category}</Typography>
                <Typography component="h3" sx={{ color: '#493728', fontSize: 18, fontWeight: 900, mb: 0.75 }}>{highlightedName(product.name, searchTerm)}</Typography>
                <Stack direction="row" spacing={1} alignItems="baseline" sx={{ mb: 1.5 }}>
                  <Typography sx={{ color: '#403a33', fontSize: 17, fontWeight: 900 }}>₹{product.price.toLocaleString('en-IN')}</Typography>
                  {product.oldPrice && <Typography component="del" sx={{ color: '#766b5d', fontSize: 14 }}>₹{product.oldPrice.toLocaleString('en-IN')}</Typography>}
                </Stack>
                <Button fullWidth variant="contained" onClick={() => onAdd(product)} sx={styles.primaryButton}>Add to cart</Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}

const styles = {
  h2: { m: 0, mb: 1, color: '#493728', fontSize: { xs: 30, md: 38 }, fontWeight: 900, lineHeight: 1.2 },
  eyebrow: { mb: 0.75, color: '#927251', fontSize: 11, fontWeight: 900, letterSpacing: '.14em' },
  section: { maxWidth: 1320, mx: 'auto', px: { xs: 2, md: 5 }, py: { xs: 5, md: 8 } },
  productGrid: { display: 'grid', gridTemplateColumns: { xs: 'repeat(4,minmax(260px,82vw))', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(4,minmax(0,1fr))' }, gap: 2, overflowX: { xs: 'auto', sm: 'visible' }, pb: { xs: 1.5, sm: 0 }, scrollSnapType: { xs: 'x mandatory', sm: 'none' }, '& > *': { scrollSnapAlign: 'start' } },
  productCard: { position: 'relative', minWidth: 0, overflow: 'hidden', border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#fffdf8', boxShadow: '0 8px 24px #4937280d' },
  badge: { position: 'absolute', zIndex: 1, top: 12, left: 12, px: 1.25, py: 0.5, borderRadius: 5, bgcolor: '#e6ebdf', color: '#3f5140', fontSize: 11, fontWeight: 900 },
  wishlistButton: { position: 'absolute', zIndex: 2, top: 10, right: 10, width: 40, height: 40, bgcolor: '#fffdf8', color: '#72533b', boxShadow: '0 3px 12px #403a3320', '&:hover': { bgcolor: '#fffaf2', color: '#a74857' } },
  category: { mb: 0.5, color: '#766b5d', fontSize: 10, fontWeight: 900, letterSpacing: '.08em' },
  primaryButton: { bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } },
};

export default function LittleJoyHome() {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('littleJoyWishlist') || '[]'); } catch { return []; }
  });
  const [notice, setNotice] = useState('');
  const searchParams = new URLSearchParams(window.location.search);
  const [searchTerm, setSearchTerm] = useState((searchParams.get('search') || '').trim().toLowerCase());
  const matchingProducts = searchTerm ? allProducts.filter((product) => productMatchesSearch(product, searchTerm)) : shopProducts;
  const visibleShopProducts = searchTerm ? allProducts : shopProducts;
  const visibleNewProducts = newProducts;
  const visibleBestProducts = bestProducts;

  useEffect(() => {
    if (!searchTerm || window.location.hash !== '#search-match') return;
    const timer = window.setTimeout(() => {
      document.getElementById('search-match')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  function toggleWishlist(product) {
    const next = wishlist.some((item) => item.name === product.name)
      ? wishlist.filter((item) => item.name !== product.name)
      : [...wishlist, { ...product, image: product.image }];
    setWishlist(next);
    localStorage.setItem('littleJoyWishlist', JSON.stringify(next));
    setNotice(next.some((item) => item.name === product.name) ? `${product.name} added to wishlist` : `${product.name} removed from wishlist`);
  }

  function addToCart(product) {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('littleJoyCart') || '[]'); } catch { cart = []; }
    const existing = cart.find((item) => item.name === product.name);
    if (existing) existing.qty += 1;
    else cart.push({ name: product.name, price: product.price, image: product.image, qty: 1 });
    localStorage.setItem('littleJoyCart', JSON.stringify(cart));
    setNotice(`${product.name} added to cart`);
  }

  function scrollCarousel(id) {
    document.getElementById(id)?.scrollBy({ left: 300, behavior: 'smooth' });
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", '& img': { display: 'block', maxWidth: '100%' }, '& a': { color: 'inherit' } }}>
        <SiteHeader onSearchChange={(value) => {
          const nextTerm = value.trim().toLowerCase();
          setSearchTerm(nextTerm);
          if (!nextTerm) window.history.replaceState({}, '', window.location.pathname);
        }} />
        <Box component="main">
          <Box component="section" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,5fr) minmax(0,7fr)' }, alignItems: 'center', gap: { xs: 3, md: 5 }, maxWidth: 1400, mx: 'auto', px: { xs: 2, md: 5 }, py: { xs: 5, md: 8 } }}>
            <Box>
              <Typography sx={styles.eyebrow}>THOUGHTFUL PLAY, EVERY DAY</Typography>
              <Typography component="h1" sx={{ color: '#493728', fontSize: { xs: 40, md: 58 }, fontWeight: 900, lineHeight: 1.08, mb: 2 }}>Find their next favourite thing.</Typography>
              <Typography sx={{ maxWidth: 590, mb: 3, color: '#59645e', fontSize: 17, lineHeight: 1.75 }}>From first discoveries to big creative ideas, find well-loved toys that make playtime feel special. Thoughtfully chosen for curious kids and the people who shop for them.</Typography>
              <Stack direction="row" flexWrap="wrap" gap={1.5}>
                <Button href="#shop" variant="contained" sx={{ ...styles.primaryButton, px: 2.5, py: 1.2 }}>Shop toys →</Button>
                <Button href="#categories" variant="outlined" sx={{ px: 2.5, py: 1.2, borderColor: '#cbd8ce', color: '#514638', fontWeight: 900, textTransform: 'none' }}>Discover play ideas</Button>
              </Stack>
            </Box>
            <Box component="img" src={image(7078762, 1600)} alt="Family enjoying creative playtime together at home" sx={{ width: '100%', height: { xs: 300, md: 480 }, objectFit: 'cover', objectPosition: 'center 45%', borderRadius: 4 }} />
          </Box>

          <Box component="section" id="categories" sx={{ px: { xs: 2, md: 5 }, py: { xs: 5, md: 8 }, bgcolor: '#fffdf8' }}>
            <Container maxWidth="xl">
              <SectionHeading eyebrow="A LITTLE PLAY GOES A LONG WAY" title="Made for curious little minds" description="Thoughtful toys for every kind of growing: building confidence, making things and finding a quiet moment." />
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,minmax(0,1fr))' }, gap: 2.5 }}>
                {playIdeas.map((item) => <Card key={item.number} component="article" sx={{ overflow: 'hidden', border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#fff', boxShadow: 'none' }}>
                  <CardMedia component="img" image={item.image} alt={item.alt} sx={{ height: { xs: 230, md: 250 }, objectFit: 'cover' }} />
                  <CardContent sx={{ p: 2.5 }}><Typography sx={styles.eyebrow}>{item.number} · {item.label}</Typography><Typography component="h3" sx={{ color: '#493728', fontSize: 21, fontWeight: 900, mb: 1 }}>{item.title}</Typography><Typography sx={{ color: '#59645e', lineHeight: 1.7 }}>{item.copy}</Typography></CardContent>
                </Card>)}
              </Box>
              <Typography sx={{ mt: 2.5, color: '#766b5d', fontSize: 13, lineHeight: 1.7 }}>Every child plays differently. Choose what feels right for their age, interests and pace. Our age suggestions are a helpful starting point—always check each toy’s individual guidance.</Typography>
            </Container>
          </Box>

          {searchTerm && <Box sx={{ maxWidth: 1320, mx: 'auto', px: { xs: 2, md: 5 }, pt: 3 }}><Alert severity="info">Search results for: {searchTerm}</Alert></Box>}
          <Box component="section" id="shop" sx={styles.section}>
            <SectionHeading title="Shop All Toys" description="Discover toys, games and puzzles for every little adventure." />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1, mt: { xs: -2, sm: -3 } }}><IconButton aria-label="Show more toys" onClick={() => scrollCarousel('shop-carousel')} sx={{ display: { xs: 'inline-flex', sm: 'none' }, bgcolor: '#fffdf8', border: '1px solid #d9e2da' }}>›</IconButton></Box>
            <Box id="shop-carousel" sx={styles.productGrid}>{visibleShopProducts.map((product) => <ProductCard key={product.name} product={product} wishlist={wishlist} onAdd={addToCart} onWishlist={toggleWishlist} searchTerm={searchTerm} />)}</Box>
            {searchTerm && <Typography role="status" sx={{ mt: 1.5, color: '#59645e', fontSize: 14 }}>{matchingProducts.length ? `${matchingProducts.length} matching product${matchingProducts.length === 1 ? '' : 's'} highlighted. Other toys are shown below.` : 'No related toys found. Other toys are shown below.'}</Typography>}
          </Box>

          <Box component="section" id="age-range" sx={{ ...styles.section, bgcolor: '#fffdf8', maxWidth: 'none' }}>
            <Container maxWidth="xl" disableGutters>
              <SectionHeading eyebrow="THE RIGHT KIND OF PLAY" title="Find their happy place" description="Browse by age and find ideas that meet them where they are." />
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(3,minmax(250px,82vw))', md: 'repeat(3,minmax(0,1fr))' }, gap: 2, overflowX: { xs: 'auto', md: 'visible' }, scrollSnapType: { xs: 'x mandatory', md: 'none' } }}>
                {ages.map((age) => <Box key={age.years} component="a" href="#shop" sx={{ minHeight: 325, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3, border: '1px solid #d9e2da', borderRadius: 3, backgroundImage: `linear-gradient(0deg,rgba(20,18,14,.88),rgba(20,18,14,0) 78%),url(${age.image})`, backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', textDecoration: 'none', scrollSnapAlign: 'start', '&:hover': { transform: 'translateY(-3px)' }, transition: 'transform .2s' }}><Typography sx={{ ...styles.eyebrow, color: '#fff' }}>{age.years}</Typography><Typography component="strong" sx={{ color: '#fff', fontSize: 23, fontWeight: 900, mb: 0.5 }}>{age.title}</Typography><Typography sx={{ color: '#fff' }}>{age.description}</Typography></Box>)}
              </Box>
            </Container>
          </Box>

          <ProductSection id="new-arrivals" eyebrow="JUST LANDED" title="Fresh reasons to play" description="New picks for curious hands and bright ideas." products={visibleNewProducts} onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} searchTerm={searchTerm} />
          <Box component="section" sx={{ bgcolor: '#fffdf8' }}><ProductSection id="best-sellers" eyebrow="FAMILY FAVOURITES" title="The ones kids come back to" description="Well-loved playtime staples for gifting, sharing and everyday fun." products={visibleBestProducts} onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} searchTerm={searchTerm} /></Box>

          <Box component="section" id="offers" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, alignItems: 'center', gap: 4, px: { xs: 2, md: 5 }, py: { xs: 5, md: 8 }, maxWidth: 1400, mx: 'auto' }}>
            <Box><Typography sx={styles.eyebrow}>A LITTLE EXTRA JOY</Typography><Typography component="h2" sx={{ ...styles.h2, fontSize: { xs: 32, md: 44 } }}>Make their first order extra special</Typography><Typography sx={{ my: 2, color: '#59645e', lineHeight: 1.75 }}>Take 10% off your first purchase. Find something lovely for playtime and use the code at checkout.</Typography>
              <Box sx={{ display: 'inline-flex', flexDirection: 'column', px: 2, py: 1.2, mb: 2.5, border: '1px dashed #927251', borderRadius: 2, bgcolor: '#fffdf8', color: '#72533b', fontSize: 22, fontWeight: 900, letterSpacing: '.08em' }}>JOY10<Typography component="span" sx={{ fontSize: 10, letterSpacing: '.1em' }}>10% OFF YOUR FIRST ORDER</Typography></Box><br />
              <Button href="#shop" variant="contained" sx={{ ...styles.primaryButton, px: 2.5, py: 1.2 }}>Find a favourite →</Button>
            </Box>
            <Box component="img" src={image(8652617, 1200)} alt="Parent and child sharing a playful moment with wooden toys" sx={{ width: '100%', height: { xs: 280, md: 430 }, objectFit: 'cover', borderRadius: 4 }} />
          </Box>
        </Box>

        <Box component="footer" sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', sm: 'repeat(3,minmax(0,1fr))' }, alignItems: 'start', gap: { xs: 2.5, sm: 3 }, px: { xs: 2, sm: 3, md: 5 }, py: { xs: 3.5, md: 5 }, bgcolor: '#514638', color: '#fffaf2' }}>
          {[
            { title: 'Quick Links', links: [['About Us', '/about'], ['Contact Us', '/contact']] },
            { title: 'Customer Support', links: [['FAQ', '/faq'], ['Terms & Conditions', '/terms'], ['Privacy Policy', '/privacy']] },
            { title: 'My Account', links: [['Login', '/login'], ['Sign Up', '/signup'], ['Forgot Password', '/forgot-password'], ['My Cart', '/cart']] },
          ].map((group) => <Box component="section" key={group.title} sx={{ minWidth: 0, '&:last-of-type': { gridColumn: { xs: '1 / -1', sm: 'auto' } } }}><Typography component="h2" sx={{ mb: 1.5, color: '#fffaf2', fontSize: 18, fontWeight: 900 }}>{group.title}</Typography><Stack spacing={0.75}>{group.links.map(([label, href]) => <Link key={href} href={href} sx={{ color: '#fffaf2', '&:hover': { color: '#e3ebe4' } }}>{label}</Link>)}</Stack></Box>)}
          <Typography sx={{ gridColumn: '1 / -1', mt: 0.5, pt: 2, borderTop: '1px solid #ffffff35', color: '#fffaf2', fontSize: 13, textAlign: { xs: 'center', sm: 'left' } }}>© 2026 Little Joy. All Rights Reserved.</Typography>
        </Box>
        <Snackbar open={Boolean(notice)} autoHideDuration={2500} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}><Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert></Snackbar>
      </Box>
    </ThemeProvider>
  );
}

function ProductCard({ product, wishlist, onAdd, onWishlist, searchTerm }) {
  const saved = wishlist.some((item) => item.name === product.name);
  return (
    <Card id={productMatchesSearch(product, searchTerm) ? 'search-match' : undefined} component="article" sx={{ ...styles.productCard, ...(productMatchesSearch(product, searchTerm) ? { border: '2px solid #b78336', boxShadow: '0 0 0 3px #f4d98266' } : {}) }}>
      {product.badge && <Box sx={styles.badge}>{product.badge}</Box>}
      <IconButton aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => onWishlist(product)} sx={styles.wishlistButton}>{saved ? <Favorite /> : <FavoriteBorder />}</IconButton>
      <CardMedia component="img" image={product.image} alt={product.alt} sx={{ height: 220, objectFit: 'cover' }} />
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Typography sx={styles.category}>{product.category}</Typography><Typography component="h3" sx={{ color: '#493728', fontSize: 18, fontWeight: 900, mb: 0.75 }}>{highlightedName(product.name, searchTerm)}</Typography>
        <Stack direction="row" spacing={1} alignItems="baseline" sx={{ mb: 1.5 }}><Typography sx={{ fontSize: 17, fontWeight: 900 }}>₹{product.price.toLocaleString('en-IN')}</Typography>{product.oldPrice && <Typography component="del" sx={{ color: '#766b5d', fontSize: 14 }}>₹{product.oldPrice.toLocaleString('en-IN')}</Typography>}</Stack>
        <Button fullWidth variant="contained" onClick={() => onAdd(product)} sx={styles.primaryButton}>Add to cart</Button>
      </CardContent>
    </Card>
  );
}

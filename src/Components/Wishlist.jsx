import React, { useEffect, useState } from 'react';
import {
  AppBar, Box, Button, Card, CardContent, CardMedia, Container,
  CssBaseline, IconButton, InputBase, Link, Stack, ThemeProvider,
  Toolbar, Typography, createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import Favorite from '@mui/icons-material/Favorite';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';

const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: { primary: { main: '#72533b', dark: '#59412f' }, background: { default: '#f1f4ef', paper: '#fffdf8' }, text: { primary: '#403a33', secondary: '#59645e' } },
  shape: { borderRadius: 12 },
});

const navItems = [
  ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
  ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

function readWishlist() {
  try {
    const stored = JSON.parse(localStorage.getItem('littleJoyWishlist') || '[]');
    return Array.isArray(stored) ? stored.filter((item) => item && item.name) : [];
  } catch {
    return [];
  }
}

export default function Wishlist() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState(readWishlist);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem('littleJoyWishlist', JSON.stringify(items));
  }, [items]);

  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  function removeItem(name) {
    setItems((current) => current.filter((item) => item.name !== name));
    setNotice('Item removed from your wishlist.');
  }

  function addToCart(product) {
    try {
      const stored = JSON.parse(localStorage.getItem('littleJoyCart') || '[]');
      const cart = Array.isArray(stored) ? stored : [];
      const existing = cart.find((item) => item.name === product.name);
      if (existing) existing.qty = (Number(existing.qty) || 0) + 1;
      else cart.push({ name: product.name, price: Number(product.price) || 0, image: product.image, qty: 1 });
      localStorage.setItem('littleJoyCart', JSON.stringify(cart));
      setNotice(`${product.name} added to your cart.`);
    } catch {
      setNotice('Could not update the cart in this browser.');
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ minHeight: '65vh', bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ mb: 0.75, color: '#927251', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' }}>SAVED FOR LATER</Typography>
            <Typography component="h1" sx={{ color: '#493728', fontSize: { xs: 34, md: 44 }, fontWeight: 900 }}>My Wishlist</Typography>
            <Typography sx={{ mt: 0.75, color: '#59645e' }}>{items.length} {items.length === 1 ? 'favourite' : 'favourites'} saved in this browser</Typography>
          </Box>

          {items.length === 0 ? (
            <Box component="section" sx={{ p: { xs: 3, md: 5 }, textAlign: 'center', border: '1px solid #d9e2da', borderRadius: 4, bgcolor: '#fffdf8' }}>
              <Box sx={{ display: 'grid', width: 64, height: 64, placeItems: 'center', mx: 'auto', mb: 1.5, borderRadius: '20px', bgcolor: '#f3e7e3', color: '#a74857' }}><FavoriteBorder sx={{ fontSize: 32 }} /></Box>
              <Typography component="h2" sx={{ color: '#493728', fontSize: 25, fontWeight: 900 }}>Your wishlist is ready for favourites</Typography>
              <Typography sx={{ my: 1.25, color: '#59645e' }}>Tap the heart on a toy to save it here.</Typography>
              <Button href="/#shop" variant="contained" sx={{ mt: 1, px: 2.5, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Explore toys</Button>
            </Box>
          ) : (
            <Box component="section" aria-label="Wishlist items" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(3,minmax(0,1fr))' }, gap: 2 }}>
              {items.map((item) => (
                <Card key={item.name} component="article" sx={{ position: 'relative', overflow: 'hidden', border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#fffdf8', boxShadow: 'none' }}>
                  <IconButton aria-label={`Remove ${item.name} from wishlist`} onClick={() => removeItem(item.name)} sx={{ position: 'absolute', zIndex: 1, top: 10, right: 10, bgcolor: '#fffdf8', color: '#a74857', boxShadow: '0 3px 12px #403a3320', '&:hover': { bgcolor: '#fffaf2' } }}><Favorite /></IconButton>
                  <CardMedia component="img" image={item.image} alt={item.alt || item.name} sx={{ height: 230, objectFit: 'cover' }} />
                  <CardContent sx={{ p: 2.25 }}>
                    {item.category && <Typography sx={{ mb: 0.5, color: '#766b5d', fontSize: 10, fontWeight: 900, letterSpacing: '.08em' }}>{item.category}</Typography>}
                    <Typography component="h2" sx={{ mb: 0.75, color: '#493728', fontSize: 19, fontWeight: 900 }}>{item.name}</Typography>
                    <Typography sx={{ mb: 1.5, color: '#403a33', fontSize: 17, fontWeight: 900 }}>₹{(Number(item.price) || 0).toLocaleString('en-IN')}</Typography>
                    <Button fullWidth variant="contained" onClick={() => addToCart(item)} sx={{ bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Add to cart</Button>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
          {notice && <Typography role="status" sx={{ mt: 2, color: '#3f5140', fontWeight: 800 }}>{notice}</Typography>}
          {items.length > 0 && <Button href="/cart" startIcon={<ShoppingCartOutlined />} sx={{ mt: 2, color: '#72533b', fontWeight: 900, textTransform: 'none' }}>View cart</Button>}
        </Container>
      </Box>
      <SiteFooter />
    </ThemeProvider>
  );
}

function SiteHeader({ query, setQuery, onSearch }) {
  const actionSx = { display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728', fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none', '&:hover': { color: '#72533b', textDecoration: 'underline' }, '& .MuiSvgIcon-root': { fontSize: 20 } };
  return (
    <Box component="header">
      <Box sx={{ px: 2, py: 0.75, bgcolor: '#514638', color: '#fffaf2', textAlign: 'center', fontSize: 13, fontWeight: 800 }}>Free Shipping on Orders Above ₹999 | Extra 10% Off Your First Order - Use Code: JOY10</Box>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fffdf8', color: '#403a33' }}>
        <Container maxWidth="xl" disableGutters>
          <Toolbar sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px minmax(260px,1fr) auto' }, gap: { xs: 1.25, md: 2.5 }, px: { xs: 2, md: 4.5 }, py: { xs: 1.5, md: 1.875 } }}>
            <Link href="/" underline="none" sx={{ color: '#72533b', fontWeight: 900, fontSize: { xs: 27, md: 32 }, justifySelf: { xs: 'center', md: 'start' } }}>Little Joy</Link>
            <Box component="form" role="search" onSubmit={onSearch} sx={{ display: 'flex', gap: 1, width: '100%', maxWidth: 600, minWidth: 0, justifySelf: 'center', gridRow: { xs: 2, md: 'auto' }, gridColumn: { xs: 1, md: 2 } }}>
              <InputBase value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for toys, games, puzzles..." inputProps={{ 'aria-label': 'Search toys, games, and puzzles' }} sx={{ flex: 1, minWidth: 0, height: 46, px: 1.5, border: '1px solid #cbdcd2', borderRadius: 2, bgcolor: '#fff', '& input': { p: 0, fontSize: 14 }, '&:focus-within': { borderColor: '#72533b', boxShadow: `0 0 0 2px ${alpha('#72533b', 0.14)}` } }} />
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

function SiteFooter() {
  const groups = [
    { title: 'Quick Links', links: [['About Us', '/about'], ['Contact Us', '/contact']] },
    { title: 'Customer Support', links: [['FAQ', '/faq'], ['Terms & Conditions', '/terms'], ['Privacy Policy', '/privacy']] },
    { title: 'My Account', links: [['Login', '/login'], ['Sign Up', '/signup'], ['Forgot Password', '/forgot-password'], ['My Cart', '/cart']] },
  ];
  return (
    <Box component="footer" sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', sm: 'repeat(3,minmax(0,1fr))' }, alignItems: 'start', gap: { xs: 2.5, sm: 3 }, px: { xs: 2, sm: 3, md: 5 }, py: { xs: 3.5, md: 5 }, bgcolor: '#514638', color: '#fffaf2' }}>
      {groups.map((group) => <Box component="section" key={group.title} sx={{ minWidth: 0, '&:last-of-type': { gridColumn: { xs: '1 / -1', sm: 'auto' } } }}>
        <Typography component="h2" sx={{ mb: 1.5, color: '#fffaf2', fontSize: 18, fontWeight: 900 }}>{group.title}</Typography>
        <Stack spacing={0.75}>{group.links.map(([label, href]) => <Link key={href} href={href} sx={{ color: '#fffaf2', '&:hover': { color: '#e3ebe4' } }}>{label}</Link>)}</Stack>
      </Box>)}
      <Typography sx={{ gridColumn: '1 / -1', mt: 0.5, pt: 2, borderTop: '1px solid #ffffff35', color: '#fffaf2', fontSize: 13, textAlign: { xs: 'center', sm: 'left' } }}>© 2026 Little Joy. All Rights Reserved.</Typography>
    </Box>
  );
}

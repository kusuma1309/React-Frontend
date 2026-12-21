import React, { useEffect, useState } from 'react';
import {
  AppBar, Box, Button, Card, CardMedia, Container, CssBaseline,
  IconButton, InputBase, Link, Stack, ThemeProvider, Toolbar, Typography,
  createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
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

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem('littleJoyCart') || '[]');
    return Array.isArray(stored) ? stored.filter((item) => item && item.name).map((item) => ({
      ...item,
      price: Number(item.price) || 0,
      qty: Math.max(1, Number(item.qty) || 1),
    })) : [];
  } catch {
    return [];
  }
}

export default function Cart() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState(readCart);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem('littleJoyCart', JSON.stringify(items));
  }, [items]);

  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  function updateQuantity(name, change) {
    setItems((current) => current
      .map((item) => item.name === name ? { ...item, qty: item.qty + change } : item)
      .filter((item) => item.qty > 0));
    setNotice('Cart updated.');
  }

  function removeItem(name) {
    setItems((current) => current.filter((item) => item.name !== name));
    setNotice('Item removed from your cart.');
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const money = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ minHeight: '65vh', bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ mb: 0.75, color: '#927251', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' }}>YOUR LITTLE JOY PICKS</Typography>
            <Typography component="h1" sx={{ color: '#493728', fontSize: { xs: 34, md: 44 }, fontWeight: 900 }}>Shopping Cart</Typography>
            <Typography sx={{ mt: 0.75, color: '#59645e' }}>{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</Typography>
          </Box>

          {items.length === 0 ? (
            <Box component="section" sx={{ p: { xs: 3, md: 5 }, textAlign: 'center', border: '1px solid #d9e2da', borderRadius: 4, bgcolor: '#fffdf8' }}>
              <Box sx={{ display: 'grid', width: 64, height: 64, placeItems: 'center', mx: 'auto', mb: 1.5, borderRadius: '20px', bgcolor: '#e3ebe4', color: '#72533b' }}><ShoppingCartOutlined sx={{ fontSize: 32 }} /></Box>
              <Typography component="h2" sx={{ color: '#493728', fontSize: 25, fontWeight: 900 }}>Your cart is waiting for a little joy</Typography>
              <Typography sx={{ my: 1.25, color: '#59645e' }}>Browse the collection and add something lovely for playtime.</Typography>
              <Button href="/#shop" variant="contained" sx={{ mt: 1, px: 2.5, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Explore toys</Button>
            </Box>
          ) : (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1.6fr) minmax(280px,.8fr)' }, alignItems: 'start', gap: 2.5 }}>
              <Box component="section" aria-label="Cart items" sx={{ display: 'grid', gap: 1.5 }}>
                {items.map((item) => (
                  <Card key={item.name} component="article" sx={{ display: 'grid', gridTemplateColumns: { xs: '96px minmax(0,1fr)', sm: '130px minmax(0,1fr)' }, gap: { xs: 1.5, sm: 2.5 }, p: { xs: 1.25, sm: 2 }, border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#fffdf8', boxShadow: 'none' }}>
                    <CardMedia component="img" image={item.image} alt={item.name} sx={{ width: '100%', height: { xs: 100, sm: 130 }, objectFit: 'cover', borderRadius: 2 }} />
                    <Box sx={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                        <Box><Typography component="h2" sx={{ color: '#493728', fontSize: { xs: 16, sm: 19 }, fontWeight: 900, lineHeight: 1.35 }}>{item.name}</Typography><Typography sx={{ mt: 0.5, color: '#72533b', fontWeight: 900 }}>{money(item.price)}</Typography></Box>
                        <IconButton aria-label={`Remove ${item.name} from cart`} onClick={() => removeItem(item.name)} sx={{ color: '#766b5d' }}><DeleteOutlined /></IconButton>
                      </Box>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #cbdcd2', borderRadius: 2, overflow: 'hidden' }}>
                          <Button aria-label={`Decrease quantity of ${item.name}`} onClick={() => updateQuantity(item.name, -1)} sx={{ minWidth: 38, color: '#493728', fontWeight: 900 }}>−</Button>
                          <Typography aria-live="polite" sx={{ minWidth: 30, textAlign: 'center', fontWeight: 800 }}>{item.qty}</Typography>
                          <Button aria-label={`Increase quantity of ${item.name}`} onClick={() => updateQuantity(item.name, 1)} sx={{ minWidth: 38, color: '#493728', fontWeight: 900 }}>+</Button>
                        </Box>
                        <Typography sx={{ color: '#403a33', fontWeight: 900 }}>Line total: {money(item.price * item.qty)}</Typography>
                      </Box>
                    </Box>
                  </Card>
                ))}
                <Button href="/#shop" sx={{ justifySelf: 'start', color: '#72533b', fontWeight: 900, textTransform: 'none' }}>← Continue shopping</Button>
              </Box>

              <Box component="aside" aria-label="Order summary" sx={{ p: { xs: 2.5, md: 3 }, border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#fffdf8' }}>
                <Typography component="h2" sx={{ mb: 2, color: '#493728', fontSize: 22, fontWeight: 900 }}>Order summary</Typography>
                <Stack spacing={1.25}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}><Typography sx={{ color: '#59645e' }}>Subtotal</Typography><Typography sx={{ fontWeight: 900 }}>{money(subtotal)}</Typography></Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}><Typography sx={{ color: '#59645e' }}>Shipping</Typography><Typography sx={{ color: '#3f5140', fontWeight: 800 }}>Calculated later</Typography></Box>
                  <Box sx={{ height: 1, bgcolor: '#d9e2da' }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}><Typography sx={{ color: '#493728', fontWeight: 900 }}>Estimated total</Typography><Typography sx={{ color: '#493728', fontWeight: 900 }}>{money(subtotal)}</Typography></Box>
                </Stack>
                <Button fullWidth onClick={() => setNotice('Checkout is a demo step. No order or payment was submitted.')} sx={{ mt: 2.5, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Continue to checkout</Button>
                <Typography sx={{ mt: 1.5, color: '#766b5d', fontSize: 12, lineHeight: 1.65 }}>This is a front-end cart demo. It does not place orders or process payments.</Typography>
                {notice && <Typography role="status" sx={{ mt: 1.25, color: '#3f5140', fontSize: 13, fontWeight: 800 }}>{notice}</Typography>}
              </Box>
            </Box>
          )}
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

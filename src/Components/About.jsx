import React, { useState } from 'react';
import { AppBar, Box, Button, Card, CardContent, Container, CssBaseline, InputBase, Link, Stack, ThemeProvider, Toolbar, Typography, createTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';

const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: { primary: { main: '#72533b', dark: '#59412f' }, background: { default: '#f1f4ef', paper: '#fffdf8' }, text: { primary: '#403a33', secondary: '#59645e' } },
  shape: { borderRadius: 12 },
});

const benefits = [
  ['01', 'Thoughtful play ideas', 'Explore choices across building, making, puzzles, pretend play and more—so there is room for every kind of curiosity.'],
  ['02', 'Easy to find your fit', 'Age cues and clear product details help you narrow down options and choose with more confidence.'],
  ['03', 'Made for real moments', 'From a quick rainy-day activity to a big birthday surprise, find toys for ordinary days and special ones.'],
  ['04', 'A calmer way to browse', 'Organised collections, helpful sections and a straightforward shopping experience keep the focus on finding a little joy.'],
];

const pageWidth = { maxWidth: 1280, mx: 'auto', px: { xs: 2, md: 5 } };
const section = { my: { xs: 2, md: 2.75 }, p: { xs: 2.75, md: 4 }, border: '1px solid #d9e2da', borderRadius: '18px', bgcolor: '#fffdf8' };
const eyebrow = { mb: 0.75, color: '#766b5d', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' };
const heading = { mb: 1.5, color: '#493728', fontSize: { xs: 30, md: 38 }, fontWeight: 900, lineHeight: 1.2 };
const lead = { mb: 1.5, color: '#493728', fontSize: 20, fontWeight: 700, lineHeight: 1.55 };
const copy = { mb: 1.5, color: '#59645e', lineHeight: 1.8 };
const photo = { display: 'block', width: '100%', height: { xs: 260, md: 370 }, objectFit: 'cover', borderRadius: '16px' };

/** About page content. The site's shared header and footer can wrap this page in App/layout. */
export default function About() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader />
      <Box component="main" sx={{ minHeight: '100vh', bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", py: { xs: 2, md: 2.5 } }}>
        <Container maxWidth={false} sx={pageWidth}>
          <Box component="section" sx={{ ...section, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.9fr 1.1fr' }, alignItems: 'center', gap: { xs: 2.5, md: 5 }, p: { xs: 3, md: 5 }, minHeight: { md: 460 }, background: 'linear-gradient(120deg,#edf1eb,#fffdf8 55%,#e3ebe4)' }}>
            <Box>
              <Typography sx={eyebrow}>A STORE BUILT AROUND PLAY</Typography>
              <Typography component="h1" sx={heading}>About Little Joy</Typography>
              <Typography sx={lead}>We believe the best toys do more than fill a playroom. They invite children to wonder, make, imagine and spend time together.</Typography>
              <Typography sx={copy}>Little Joy began with a simple thought: choosing a toy should feel as joyful as giving one. We wanted to bring families a considered collection of playthings for the everyday moments that become childhood memories—from a first wooden puzzle to a living-room fort that takes over the whole afternoon.</Typography>
              <Button href="/#shop" variant="contained" sx={buttonStyle}>Explore the collection →</Button>
            </Box>
            <Box component="img" src="https://images.pexels.com/photos/31152759/pexels-photo-31152759.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Family sharing a relaxed playtime together at home" sx={{ ...photo, height: { xs: 260, md: 340 } }} />
          </Box>

          <Box component="section" sx={{ ...section, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'center', gap: { xs: 2.5, md: 6 }, p: { xs: 3, md: 4.75 } }}>
            <Box component="img" src="https://images.pexels.com/photos/4473559/pexels-photo-4473559.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Two children building with wooden blocks on a rug" sx={photo} />
            <Box>
              <Typography sx={eyebrow}>HOW IT BEGAN</Typography>
              <Typography component="h2" sx={heading}>Our Story</Typography>
              <Typography sx={lead}>Little Joy grew from the belief that play deserves a little more thought.</Typography>
              <Typography sx={copy}>In a world of endless choices, finding a toy that feels right can be surprisingly difficult. We set out to make that search easier with a welcoming place to discover play for different ages, interests and everyday occasions.</Typography>
              <Typography sx={copy}>Our collection brings together creative, active, comforting and learning-through-play ideas. We want every visit to help a parent or gift-giver find something that feels considered, useful and full of possibility.</Typography>
              <Typography sx={{ ...copy, mb: 0 }}>Because the memorable part is rarely the toy by itself. It is the story built around it, the game shared after dinner, or the proud “look what I made” moment.</Typography>
            </Box>
          </Box>

          <Box component="section" sx={{ ...section, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'center', gap: { xs: 2.5, md: 6 }, p: { xs: 3, md: 4.75 }, bgcolor: '#e3ebe4' }}>
            <Box>
              <Typography sx={eyebrow}>PLAY WITH PURPOSE</Typography>
              <Typography component="h2" sx={heading}>Our Mission</Typography>
              <Typography sx={lead}>Make discovering a good toy feel simple, inspiring and personal.</Typography>
              <Typography sx={copy}>We bring together toys that give children room to try things their own way—building, making, pretending, puzzling and moving. We want families to find ideas that suit the child in front of them, not just another item on a shelf.</Typography>
              <Typography sx={{ ...copy, mb: 0 }}>We also believe shopping should be clear and comfortable: helpful age cues, straightforward product details, and a collection organised around the ways children love to play.</Typography>
            </Box>
            <Box component="img" src="https://images.pexels.com/photos/3933108/pexels-photo-3933108.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Young child playing thoughtfully with wooden blocks" sx={photo} />
          </Box>

          <Box component="section" sx={{ ...section, textAlign: 'center', bgcolor: '#edf1eb' }}>
            <Typography sx={eyebrow}>WHAT WE HOPE TO MAKE POSSIBLE</Typography>
            <Typography component="h2" sx={heading}>Our Vision</Typography>
            <Typography sx={lead}>A little more wonder in the everyday.</Typography>
            <Typography sx={{ ...copy, maxWidth: 850, mx: 'auto', mb: 0 }}>We imagine a place families return to when they need a thoughtful birthday gift, a rainy-day idea or a new way to play together. Little Joy is here to make those discoveries feel warm, easy and worth remembering.</Typography>
          </Box>

          <Box component="section" sx={{ ...section, p: { xs: 2.5, md: 4 } }}>
            <Box sx={{ mb: 3.5, textAlign: 'center' }}>
              <Typography sx={eyebrow}>THE LITTLE JOY DIFFERENCE</Typography>
              <Typography component="h2" sx={heading}>Why families shop with us</Typography>
              <Typography sx={{ ...copy, maxWidth: 760, mx: 'auto', mb: 0 }}>We make it easier to find something that fits the child, the moment and the kind of play you want to encourage.</Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(4,minmax(0,1fr))' }, gap: 2.25 }}>
              {benefits.map(([number, title, description]) => <Card component="article" key={number} sx={{ minHeight: 210, border: '1px solid #d9e2da', borderRadius: '14px', bgcolor: '#f2f5f2', boxShadow: 'none' }}>
                <CardContent sx={{ p: 2.75 }}>
                  <Typography sx={{ mb: 1, color: '#72533b', fontWeight: 900 }}>{number}</Typography>
                  <Typography component="h3" sx={{ mb: 1, color: '#493728', fontSize: 18, fontWeight: 900 }}>{title}</Typography>
                  <Typography sx={{ color: '#59645e', lineHeight: 1.8 }}>{description}</Typography>
                </CardContent>
              </Card>)}
            </Box>
          </Box>

          <Box component="section" sx={{ ...section, textAlign: 'center', bgcolor: '#e3ebe4' }}>
            <Typography component="h2" sx={heading}>Let the Adventures Begin!</Typography>
            <Typography sx={copy}>Explore our collection and find something special for your little ones.</Typography>
            <Button href="/#shop" variant="contained" sx={buttonStyle}>Explore Our Toys</Button>
          </Box>
        </Container>
      </Box>
      <SiteFooter />
    </ThemeProvider>
  );
}

function SiteHeader() {
  const [query, setQuery] = useState('');
  function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) return;
    window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  const actionSx = {
    display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728',
    fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none',
    '&:hover': { color: '#72533b', textDecoration: 'underline' },
    '& .MuiSvgIcon-root': { fontSize: 20 },
  };

  const navItems = [
    ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
    ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
    ['About Us', '/about'], ['Contact Us', '/contact'],
  ];

  return (
    <Box component="header" sx={{ fontFamily: "'Nunito', Arial, sans-serif" }}>
      <Box sx={{ px: 2, py: 0.75, bgcolor: '#514638', color: '#fffaf2', textAlign: 'center', fontSize: 13, fontWeight: 800 }}>
        Free Shipping on Orders Above {'\u20B9'}999 | Extra 10% Off on Your First Order - Use Code: JOY10
      </Box>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fffdf8', color: '#403a33' }}>
        <Container maxWidth="xl" disableGutters>
          <Toolbar sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px minmax(260px,1fr) auto' }, gap: { xs: 1.25, md: 2.5 }, px: { xs: 2, md: 4.5 }, py: { xs: 1.5, md: 1.875 } }}>
            <Link href="/" underline="none" sx={{ color: '#72533b', fontWeight: 900, fontSize: { xs: 27, md: 32 }, justifySelf: { xs: 'center', md: 'start' } }}>Little Joy</Link>
            <Box component="form" role="search" onSubmit={handleSearch} sx={{ display: 'flex', gap: 1, width: '100%', maxWidth: 600, minWidth: 0, justifySelf: 'center', gridRow: { xs: 2, md: 'auto' }, gridColumn: { xs: 1, md: 2 } }}>
              <InputBase value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for toys, games, puzzles..." inputProps={{ 'aria-label': 'Search for toys, games, and puzzles' }} sx={{ flex: 1, minWidth: 0, height: 46, px: 1.5, border: '1px solid #cbdcd2', borderRadius: 2, bgcolor: '#fff', '& input': { p: 0, fontSize: 14 }, '&:focus-within': { borderColor: '#72533b', boxShadow: `0 0 0 2px ${alpha('#72533b', 0.14)}` } }} />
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
    <Box component="footer" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 3, px: { xs: 2.5, md: 5 }, py: 5, bgcolor: '#514638', color: '#fffaf2', fontFamily: "'Nunito', Arial, sans-serif" }}>
      {groups.map((group) => <Box component="section" key={group.title} sx={{ flex: '1 1 180px' }}>
        <Typography component="h2" sx={{ mb: 1.5, color: '#fffaf2', fontSize: 18, fontWeight: 900 }}>{group.title}</Typography>
        <Stack spacing={0.75}>{group.links.map(([label, href]) => <Link key={href} href={href} sx={{ color: '#fffaf2', '&:hover': { color: '#e3ebe4' } }}>{label}</Link>)}</Stack>
      </Box>)}
      <Typography sx={{ width: '100%', mt: 2, pt: 2, borderTop: '1px solid #ffffff35', color: '#fffaf2', fontSize: 13 }}>{'\u00A9 2026 Little Joy. All Rights Reserved.'}</Typography>
    </Box>
  );
}

const buttonStyle = {
  px: 2.25, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900,
  textTransform: 'none', borderRadius: '8px',
  '&:hover': { bgcolor: '#59412f', color: '#fffaf2' },
};

import React, { useState } from 'react';
import {
  Accordion, AccordionDetails, AccordionSummary, AppBar, Box, Button,
  Container, CssBaseline, InputBase, Link, Stack, ThemeProvider, Toolbar,
  Typography, createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import ExpandMore from '@mui/icons-material/ExpandMore';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';

const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: { primary: { main: '#72533b', dark: '#59412f' }, background: { default: '#f1f4ef', paper: '#fffdf8' }, text: { primary: '#403a33', secondary: '#59645e' } },
  shape: { borderRadius: 12 },
});

const faqGroups = [
  {
    title: 'General Questions',
    questions: [
      ['What is Little Joy?', 'Little Joy is an online toy store offering a variety of fun, creative and educational toys for children.'],
      ['How can I browse your products?', 'You can explore toys through the different categories available on our homepage.'],
    ],
  },
  {
    title: 'Orders and Payments',
    questions: [
      ['How can I place an order?', 'Browse our products, select the toys you like, add them to your cart and proceed to checkout.'],
      ['What payment methods are accepted?', 'Available payment methods will be displayed during the checkout process.'],
      ['Can I modify or cancel my order?', 'Please contact our customer support team as soon as possible for assistance with an order.'],
    ],
  },
  {
    title: 'Shipping and Delivery',
    questions: [
      ['How long does delivery take?', 'Delivery time depends on your location and product availability.'],
      ['Do you offer free shipping?', 'Free shipping is available on orders above ₹999, according to the offer displayed on our website.'],
      ['Can I track my order?', 'Order tracking information can be shared once the order has been dispatched.'],
    ],
  },
  {
    title: 'Returns and Refunds',
    questions: [
      ['Can I return a product?', 'Return requests are handled according to the applicable return policy.'],
      ['How can I request a refund?', 'Contact our customer support team with your order details to request refund assistance.'],
    ],
  },
  {
    title: 'Products and Account',
    questions: [
      ['Are your toys suitable for all age groups?', 'Each product should be used according to its recommended age information.'],
      ['Do I need an account to shop?', 'You can create an account to manage your shopping information and orders.'],
      ['What should I do if I forget my password?', 'Visit the Forgot Password page to begin the password recovery process.', 'Reset Your Password', '/forgot-password'],
    ],
  },
];

const navItems = [
  ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
  ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

export default function FAQ() {
  const [query, setQuery] = useState('');
  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 2, md: 5 }, py: { xs: 2, md: 2.5 }, bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 2.75 } }}>
        <Box component="section" sx={{ ...section, gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.9fr 1.1fr' }, alignItems: 'center', gap: { xs: 2.5, md: 5 }, p: { xs: 3, md: 5 }, background: 'linear-gradient(120deg,#edf1eb,#fffdf8 55%,#e3ebe4)' }}>
          <Box>
            <Typography sx={eyebrow}>A LITTLE HELP, RIGHT THIS WAY</Typography>
            <Typography component="h1" sx={{ ...heading, fontSize: { xs: 30, md: 36 } }}>Questions? We’re happy to help.</Typography>
            <Typography sx={copy}>Find quick answers about choosing toys, placing an order, delivery and more. Open a question to see the details.</Typography>
            <Link href="/contact" sx={buttonLink}>Still need a hand? Contact our team →</Link>
          </Box>
          <Box component="img" src="https://images.pexels.com/photos/6692844/pexels-photo-6692844.jpeg?auto=compress&cs=tinysrgb&w=1300" alt="Family working together on a puzzle at home" sx={{ width: '100%', height: { xs: 260, md: 340 }, objectFit: 'cover', borderRadius: '16px' }} />
        </Box>

        {faqGroups.map((group) => <Box component="section" key={group.title} sx={section}>
          <Typography component="h2" sx={{ ...heading, pb: 1.25, borderBottom: '1px solid #d9e2da', fontSize: 22 }}>{group.title}</Typography>
          {group.questions.map(([question, answer, linkText, href]) => <Accordion key={question} disableGutters elevation={0} sx={{ my: 1.25, border: '1px solid #d9e2da', borderRadius: '11px !important', bgcolor: '#f2f5f2', '&:before': { display: 'none' }, '&.Mui-expanded': { my: 1.25 } }}>
            <AccordionSummary expandIcon={<ExpandMore />} aria-controls={`${slug(question)}-content`} id={`${slug(question)}-header`} sx={{ px: 2, color: '#493728', fontWeight: 800, '& .MuiAccordionSummary-content': { my: 1.5 } }}>
              {question}
            </AccordionSummary>
            <AccordionDetails id={`${slug(question)}-content`} sx={{ px: 2, pt: 0, color: '#59645e', lineHeight: 1.75 }}>
              <Typography sx={{ color: 'inherit', lineHeight: 'inherit' }}>{answer}</Typography>
              {linkText && <Link href={href} sx={{ display: 'inline-block', mt: 1, color: '#72533b', fontWeight: 800 }}>{linkText}</Link>}
            </AccordionDetails>
          </Accordion>)}
        </Box>)}

        <Box component="section" aria-label="Playtime at home" sx={{ overflow: 'hidden', p: 0, border: '1px solid #d9e2da', borderRadius: '16px', bgcolor: '#e3ebe4' }}>
          <Box component="img" src="https://images.pexels.com/photos/9328014/pexels-photo-9328014.jpeg?auto=compress&cs=tinysrgb&w=1100" alt="Toddler exploring toys at home" sx={{ width: '100%', height: 230, objectFit: 'cover' }} />
          <Box sx={{ p: 2.5 }}>
            <Typography sx={eyebrow}>A LITTLE JOY, EVERY DAY</Typography>
            <Typography component="h2" sx={{ ...heading, fontSize: 25 }}>Good play starts with the right fit.</Typography>
            <Typography sx={copy}>Check age guidance and product details to find a toy that suits your child and the moment.</Typography>
            <Link href="/#shop" sx={{ color: '#72533b', fontWeight: 800 }}>Browse toys →</Link>
          </Box>
        </Box>

        <Box component="section" sx={{ ...section, gridColumn: '1 / -1', textAlign: 'center', bgcolor: '#e3ebe4' }}>
          <Typography component="h2" sx={heading}>Still Have Questions?</Typography>
          <Typography sx={copy}>We are happy to help! Contact our team for any additional assistance.</Typography>
          <Button href="/contact" variant="contained" sx={primaryButton}>Contact Us</Button>
        </Box>
      </Box>
      <SiteFooter />
    </ThemeProvider>
  );
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function SiteHeader({ query, setQuery, onSearch }) {
  const actionSx = { display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728', fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none', '&:hover': { color: '#72533b', textDecoration: 'underline' }, '& .MuiSvgIcon-root': { fontSize: 20 } };
  return (
    <Box component="header" sx={{ fontFamily: "'Nunito', Arial, sans-serif" }}>
      <Box sx={{ px: 2, py: 0.75, bgcolor: '#514638', color: '#fffaf2', textAlign: 'center', fontSize: 13, fontWeight: 800 }}>Free Shipping on Orders Above ₹999 | Extra 10% Off Your First Order</Box>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fffdf8', color: '#403a33' }}>
        <Container maxWidth="xl" disableGutters>
          <Toolbar sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '220px minmax(260px,1fr) auto' }, gap: { xs: 1.25, md: 2.5 }, px: { xs: 2, md: 4.5 }, py: { xs: 1.5, md: 1.875 } }}>
            <Link href="/" underline="none" sx={{ color: '#72533b', fontWeight: 900, fontSize: { xs: 27, md: 32 }, justifySelf: { xs: 'center', md: 'start' } }}>Little Joy</Link>
            <Box component="form" role="search" onSubmit={onSearch} sx={{ display: 'flex', gap: 1, width: '100%', maxWidth: 600, minWidth: 0, justifySelf: 'center', gridRow: { xs: 2, md: 'auto' }, gridColumn: { xs: 1, md: 2 } }}>
              <InputBase value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for toys..." inputProps={{ 'aria-label': 'Search for toys' }} sx={{ flex: 1, minWidth: 0, height: 46, px: 1.5, border: '1px solid #cbdcd2', borderRadius: 2, bgcolor: '#fff', '& input': { p: 0, fontSize: 14 }, '&:focus-within': { borderColor: '#72533b', boxShadow: `0 0 0 2px ${alpha('#72533b', 0.14)}` } }} />
              <Button type="submit" variant="contained" startIcon={<Search />} sx={{ px: 2, bgcolor: '#72533b', color: '#fffaf2', textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Search</Box></Button>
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
      {groups.map((group) => <Box component="section" key={group.title} sx={{ flex: '1 1 180px' }}><Typography component="h2" sx={{ mb: 1.5, color: '#fffaf2', fontSize: 18, fontWeight: 900 }}>{group.title}</Typography><Stack spacing={0.75}>{group.links.map(([label, href]) => <Link key={href} href={href} sx={{ color: '#fffaf2', '&:hover': { color: '#e3ebe4' } }}>{label}</Link>)}</Stack></Box>)}
      <Typography sx={{ width: '100%', mt: 2, pt: 2, borderTop: '1px solid #ffffff35', color: '#fffaf2', fontSize: 13 }}>{'\u00A9 2026 Little Joy. All Rights Reserved.'}</Typography>
    </Box>
  );
}

const eyebrow = { mb: 0.75, color: '#766b5d', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' };
const heading = { mb: 1.5, color: '#493728', fontSize: { xs: 30, md: 36 }, fontWeight: 900, lineHeight: 1.2 };
const copy = { mb: 2, color: '#59645e', lineHeight: 1.8 };
const section = { p: { xs: 2.5, md: 3.25 }, border: '1px solid #d9e2da', borderRadius: '16px', bgcolor: '#fffdf8' };
const buttonLink = { display: 'inline-block', px: 2.25, py: 1.15, borderRadius: '8px', bgcolor: '#72533b', color: '#fffaf2', fontWeight: 800, textDecoration: 'none', '&:hover': { bgcolor: '#59412f' } };
const primaryButton = { px: 2.25, py: 1.15, borderRadius: '8px', bgcolor: '#72533b', color: '#fffaf2', fontWeight: 800, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } };

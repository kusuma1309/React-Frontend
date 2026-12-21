import React, { useState } from 'react';
import {
  Accordion, AccordionDetails, AccordionSummary, AppBar, Box, Button,
  Container, CssBaseline, InputBase, Link, Stack,
  ThemeProvider, Toolbar, Typography, createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import ExpandMore from '@mui/icons-material/ExpandMore';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';

const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: {
    primary: { main: '#72533b', dark: '#59412f' },
    background: { default: '#f1f4ef', paper: '#fffdf8' },
    text: { primary: '#403a33', secondary: '#59645e' },
  },
  shape: { borderRadius: 12 },
});

const privacySections = [
  {
    title: 'Information you choose to provide',
    body: 'The Contact page asks for your name, email address, and message, with a required Indian mobile number and an optional subject. In this demonstration, submitting that form saves the entry in this browser’s local storage and shows a saved-in-this-browser message. It does not send the entry to a Little Joy server.',
  },
  {
    title: 'Information stored on this device',
    body: 'The demo stores wishlist items, cart items, and Contact form entries in browser local storage. These values remain on the device and browser profile where you used the site. Clearing the browser’s site data removes them. Avoid entering sensitive information into the demo.',
  },
  {
    title: 'Search and browsing',
    body: 'The search box puts the search phrase in the homepage URL as a query parameter. The current app code does not include an analytics service or an account system. Your browser, network provider, and any hosting provider may still process technical connection information under their own practices.',
  },
  {
    title: 'Third-party content',
    body: 'Some pages load images from Pexels. The Contact page embeds a Google Maps frame. Opening those pages can cause your browser to request content from those providers, who may receive technical information such as your IP address. Their privacy notices govern their services.',
  },
  {
    title: 'Why information is used',
    body: 'In this front-end demonstration, information you enter is used to show the page behavior you requested, such as saving a contact form entry, wishlist, or cart in your browser. No live order processing, payment processing, or server-side contact inbox is connected.',
  },
  {
    title: 'Your choices and requests',
    body: 'You can remove locally stored demo data by clearing this site’s data in your browser settings. You can contact the business directly by email for questions about this notice.',
  },
  {
    title: 'Children’s information',
    body: 'Little Joy is presented as a toy store for families, but this demo is intended for adults to browse and use. A parent or guardian should submit any inquiry and should not enter a child’s sensitive personal information.',
  },
  {
    title: 'Changes to this notice',
    body: 'This notice may change when the site’s features or data handling change. The page date below identifies the current demo text. Before using this as a live store policy, the business should confirm its actual data flows, service providers, contact details, and legal obligations.',
  },
];

const pageSx = {
  maxWidth: 1240, mx: 'auto', px: { xs: 2, md: 5 },
};
const cardSx = {
  p: { xs: 2.5, md: 4 }, mb: 2, border: '1px solid #d9e2da',
  borderRadius: '16px', bgcolor: '#fffdf8',
};
const headingSx = { mb: 1.25, color: '#493728', fontSize: { xs: 24, md: 30 }, fontWeight: 900, lineHeight: 1.2 };
const bodySx = { color: '#59645e', lineHeight: 1.8 };
const navItems = [
  ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
  ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

export default function Privacy() {
  const [query, setQuery] = useState('');

  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ minHeight: '70vh', bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif", py: { xs: 2, md: 3 } }}>
        <Container maxWidth={false} sx={pageSx}>
          <Box component="section" sx={{ ...cardSx, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr .9fr' }, alignItems: 'center', gap: { xs: 2, md: 5 }, py: { xs: 3, md: 5 }, background: 'linear-gradient(120deg,#edf1eb,#fffdf8 55%,#e3ebe4)' }}>
            <Box>
              <Typography sx={{ mb: 0.75, color: '#927251', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' }}>YOUR INFORMATION, EXPLAINED</Typography>
              <Typography component="h1" sx={{ ...headingSx, fontSize: { xs: 34, md: 46 } }}>Privacy Policy</Typography>
              <Typography sx={{ ...bodySx, mb: 1.5, fontSize: { xs: 16, md: 18 } }}>This page describes what the current Little Joy demonstration stores in your browser and what happens when you use its forms and embedded content.</Typography>
              <Typography sx={{ color: '#766b5d', fontSize: 13, fontWeight: 800 }}>Last updated: 20 December 2026</Typography>
            </Box>
            <Box component="img" src="https://images.pexels.com/photos/4473559/pexels-photo-4473559.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Children playing together with wooden blocks" sx={{ width: '100%', height: { xs: 230, md: 300 }, objectFit: 'cover', borderRadius: '14px' }} />
          </Box>

          <Box component="section" aria-labelledby="privacy-at-a-glance" sx={cardSx}>
            <Typography id="privacy-at-a-glance" component="h2" sx={headingSx}>At a glance</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,minmax(0,1fr))' }, gap: 1.5, mt: 2 }}>
              {[
                ['Saved in your browser', 'Wishlist, cart, and contact form demo entries use local storage on this device.'],
                ['No live checkout', 'The current project has no connected payment processor or order backend.'],
                ['You control local data', 'Clear this site’s browser data to remove items saved by the demo.'],
              ].map(([title, copy]) => (
                <Box key={title} sx={{ p: 2, border: '1px solid #d9e2da', borderRadius: 3, bgcolor: '#f5f7f2' }}>
                  <Typography component="h3" sx={{ mb: 0.5, color: '#493728', fontWeight: 900 }}>{title}</Typography>
                  <Typography sx={{ ...bodySx, fontSize: 14 }}>{copy}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box component="section" aria-labelledby="privacy-details" sx={cardSx}>
            <Typography id="privacy-details" component="h2" sx={headingSx}>Full details</Typography>
            <Typography sx={{ ...bodySx, mb: 1.5 }}>Open a section to read how the current demo handles that topic.</Typography>
            {privacySections.map(({ title, body }, index) => (
              <Accordion key={title} disableGutters elevation={0} defaultExpanded={index === 0} sx={{ my: 1, border: '1px solid #d9e2da', borderRadius: '10px !important', bgcolor: '#f5f7f2', '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMore />} aria-controls={`privacy-panel-${index}`} id={`privacy-heading-${index}`} sx={{ px: 2, color: '#493728', fontWeight: 900 }}>
                  {title}
                </AccordionSummary>
                <AccordionDetails id={`privacy-panel-${index}`} sx={{ px: 2, pt: 0 }}>
                  <Typography sx={bodySx}>{body}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          <Typography sx={{ px: 1, pb: 1, color: '#766b5d', fontSize: 13, lineHeight: 1.7 }}>
            This page describes the behavior visible in the current front-end project. Confirm the actual business practices and obtain appropriate review before using it as a live legal privacy notice.
          </Typography>
        </Container>
      </Box>
      <SiteFooter />
    </ThemeProvider>
  );
}

function SiteHeader({ query, setQuery, onSearch }) {
  const actionSx = {
    display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728',
    fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none',
    '&:hover': { color: '#72533b', textDecoration: 'underline' },
    '& .MuiSvgIcon-root': { fontSize: 20 },
  };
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
    <Box component="footer" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 3, px: { xs: 2.5, md: 5 }, py: 5, bgcolor: '#514638', color: '#fffaf2' }}>
      {groups.map((group) => <Box component="section" key={group.title} sx={{ flex: '1 1 180px' }}>
        <Typography component="h2" sx={{ mb: 1.5, color: '#fffaf2', fontSize: 18, fontWeight: 900 }}>{group.title}</Typography>
        <Stack spacing={0.75}>{group.links.map(([label, href]) => <Link key={href} href={href} sx={{ color: '#fffaf2', '&:hover': { color: '#e3ebe4' } }}>{label}</Link>)}</Stack>
      </Box>)}
      <Typography sx={{ width: '100%', mt: 2, pt: 2, borderTop: '1px solid #ffffff35', color: '#fffaf2', fontSize: 13 }}>© 2026 Little Joy. All Rights Reserved.</Typography>
    </Box>
  );
}

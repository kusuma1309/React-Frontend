import React, { useState } from 'react';
import { EMAIL_FORMAT_MESSAGE, isValidEmail } from '../utils/validation';
import {
  AppBar, Box, Button, Checkbox, Container, CssBaseline, FormControlLabel,
  InputBase, Link, Stack, TextField, ThemeProvider, Toolbar, Typography,
  createTheme,
} from '@mui/material';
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

const navItems = [
  ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
  ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

export default function Signup() {
  const [query, setQuery] = useState('');
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  function handleSearch(event) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!values.name.trim() || !values.email.trim() || !values.password || !values.confirmPassword) {
      setError(true);
      setMessage('Please complete all required fields.');
      return;
    }
    if (!/^[\p{L}][\p{L} .'-]{0,49}$/u.test(values.name.trim())) {
      setError(true);
      setMessage('Enter a valid name using letters, spaces, apostrophes, or hyphens.');
      return;
    }
    if (!isValidEmail(values.email)) {
      setError(true);
      setMessage(EMAIL_FORMAT_MESSAGE);
      return;
    }
    if (values.password.length < 8) {
      setError(true);
      setMessage('Choose a password with at least 8 characters.');
      return;
    }
    if (values.password !== values.confirmPassword) {
      setError(true);
      setMessage('The passwords do not match.');
      return;
    }
    if (!agree) {
      setError(true);
      setMessage('Please agree to the Terms & Conditions and Privacy Policy to continue.');
      return;
    }
    setError(false);
    setMessage('Account creation is a front-end demo here. No account service is connected, and your details were not sent or saved.');
  }

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#fff', borderRadius: 2,
      '& fieldset': { borderColor: '#cbdcd2' },
      '&.Mui-focused fieldset': { borderColor: '#72533b' },
    },
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ minHeight: '65vh', display: 'grid', placeItems: 'center', px: 2, py: { xs: 4, md: 7 }, bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif" }}>
        <Container maxWidth="sm">
          <Box component="section" sx={{ p: { xs: 2.5, sm: 4.5 }, border: '1px solid #d9e2da', borderRadius: '18px', bgcolor: '#fffdf8', boxShadow: '0 12px 32px #4937280c' }}>
            <Box sx={{ display: 'grid', width: 54, height: 54, placeItems: 'center', mb: 1.5, borderRadius: '16px', bgcolor: '#e3ebe4', color: '#72533b' }}><AccountCircleOutlined /></Box>
            <Typography sx={{ mb: 0.75, color: '#927251', fontSize: 11, fontWeight: 900, letterSpacing: '.15em' }}>A LITTLE JOY STARTS HERE</Typography>
            <Typography component="h1" sx={{ mb: 1, color: '#493728', fontSize: { xs: 32, md: 38 }, fontWeight: 900 }}>Create your account</Typography>
            <Typography sx={{ mb: 2.5, color: '#59645e', lineHeight: 1.7 }}>Create an account to make your Little Joy experience feel like yours. This project currently shows the form only; account creation is not connected to a service.</Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 1.75 }}>
              <TextField label="Full name" name="name" autoComplete="name" required value={values.name} onChange={handleChange} sx={fieldSx} />
              <TextField label="Email address" type="email" name="email" autoComplete="email" required value={values.email} onChange={handleChange} sx={fieldSx} />
              <TextField label="Password" type="password" name="password" autoComplete="new-password" required value={values.password} onChange={handleChange} helperText="Use at least 8 characters." sx={fieldSx} />
              <TextField label="Confirm password" type="password" name="confirmPassword" autoComplete="new-password" required value={values.confirmPassword} onChange={handleChange} sx={fieldSx} />
              <FormControlLabel
                control={<Checkbox checked={agree} onChange={(event) => { setAgree(event.target.checked); setMessage(''); }} sx={{ color: '#927251', '&.Mui-checked': { color: '#72533b' } }} />}
                label={<Typography sx={{ color: '#59645e', fontSize: 14 }}>I agree to the <Link href="/terms" sx={{ color: '#72533b', fontWeight: 800 }}>Terms & Conditions</Link> and <Link href="/privacy" sx={{ color: '#72533b', fontWeight: 800 }}>Privacy Policy</Link>.</Typography>}
                sx={{ alignItems: 'flex-start', ml: -1, '& .MuiFormControlLabel-label': { pt: 1 } }}
              />
              {message && <Typography role={error ? 'alert' : 'status'} sx={{ p: 1.25, borderRadius: 2, bgcolor: error ? '#fae9e6' : '#edf1eb', color: error ? '#973b32' : '#3f5140', lineHeight: 1.6, fontSize: 14 }}>{message}</Typography>}
              <Button type="submit" variant="contained" sx={{ mt: 0.5, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Create account</Button>
            </Box>
            <Typography sx={{ mt: 2.5, color: '#59645e', textAlign: 'center', fontSize: 14 }}>Already have an account? <Link href="/login" sx={{ color: '#72533b', fontWeight: 900 }}>Log in</Link></Typography>
            <Typography sx={{ mt: 2, color: '#766b5d', fontSize: 12, lineHeight: 1.6 }}>This demo does not save or send the details you enter. Do not use a real password here.</Typography>
          </Box>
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

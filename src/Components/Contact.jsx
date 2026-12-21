import React, { useState } from 'react';
import { EMAIL_FORMAT_MESSAGE, isValidEmail } from '../utils/validation';
import {
  Alert, AppBar, Box, Button, Card, CardContent, Container, CssBaseline,
  InputAdornment, InputBase, Link, Snackbar, Stack, TextField, ThemeProvider, Toolbar,
  Typography, createTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import AccountCircleOutlined from '@mui/icons-material/AccountCircleOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import Search from '@mui/icons-material/Search';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';

const theme = createTheme({
  typography: { fontFamily: "'Nunito', Arial, sans-serif", button: { fontWeight: 800 } },
  palette: { primary: { main: '#72533b', dark: '#59412f' }, background: { default: '#f1f4ef', paper: '#fffdf8' }, text: { primary: '#403a33', secondary: '#59645e' } },
  shape: { borderRadius: 12 },
});

const contactDetails = [
  { title: 'Email Us', value: 'support@littlejoy.in', href: 'mailto:support@littlejoy.in', Icon: EmailOutlined },
  { title: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210', Icon: PhoneOutlined },
  { title: 'Our Location', value: 'Little Joy, Main Road, Kadiri, Andhra Pradesh 515591', Icon: LocationOnOutlined },
  { title: 'Working Hours', value: 'Monday - Saturday: 9:00 AM - 6:00 PM', Icon: AccessTimeOutlined },
];

const navItems = [
  ['Home', '/'], ['Shop All', '/#shop'], ['Categories', '/#categories'],
  ['New Arrivals', '/#new-arrivals'], ['Offers', '/#offers'],
  ['About Us', '/about'], ['Contact Us', '/contact'],
];

export default function Contact() {
  const [query, setQuery] = useState('');
  const [values, setValues] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState('');

  function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) return;
    window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  function validate(nextValues) {
    const nextErrors = {};
    if (!nextValues.name.trim()) nextErrors.name = 'Please complete this required field.';
    else if (!/^[\p{L}][\p{L} .'-]{0,49}$/u.test(nextValues.name.trim())) nextErrors.name = 'Use 1-50 letters only. Spaces, apostrophes, and hyphens are allowed; numbers are not.';
    if (!nextValues.email.trim()) nextErrors.email = 'Please complete this required field.';
    else if (!isValidEmail(nextValues.email)) nextErrors.email = EMAIL_FORMAT_MESSAGE;
    if (!nextValues.phone) nextErrors.phone = 'Please enter your Indian mobile number.';
    else if (!/^[6-9]\d{9}$/.test(nextValues.phone)) nextErrors.phone = 'The phone number is invalid.';
    if (!nextValues.message.trim()) nextErrors.message = 'Please complete this required field.';
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    let phoneValue = value;
    if (name === 'phone') {
      phoneValue = phoneValue.trim().replace(/[\s()-]/g, '');
      if (/^(?:\+91|0091)/.test(phoneValue)) phoneValue = phoneValue.replace(/^(?:\+91|0091)/, '');
      else if (/^91\d{10}$/.test(phoneValue)) phoneValue = phoneValue.slice(2);
      phoneValue = phoneValue.replace(/\D/g, '').slice(0, 10);
    }
    const nextValues = { ...values, [name]: name === 'phone' ? phoneValue : value };
    setValues(nextValues);
    if (submitted) setErrors(validate(nextValues));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const record = {
      form: 'contact-form',
      page: '/contact',
      submittedAt: new Date().toISOString(),
      fields: { ...values, phone: `+91${values.phone}` },
    };
    try {
      const previous = JSON.parse(localStorage.getItem('littleJoyFormSubmissions') || '[]');
      const submissions = Array.isArray(previous) ? previous : [];
      submissions.push(record);
      localStorage.setItem('littleJoyFormSubmissions', JSON.stringify(submissions));
      setNotice('Saved in this browser.');
    } catch {
      setNotice('Could not save this submission in this browser.');
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box component="main" sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 2, md: 5 }, pt: { xs: 2, md: 2.5 }, pb: { xs: 4, md: 6 }, bgcolor: '#f1f4ef', color: '#403a33', fontFamily: "'Nunito', Arial, sans-serif" }}>
        <Box component="section" sx={{ my: { xs: 2, md: 2.75 }, p: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.9fr 1.1fr' }, alignItems: 'center', gap: { xs: 2.5, md: 5 }, minHeight: { md: 410 }, border: '1px solid #d9e2da', borderRadius: '18px', background: 'linear-gradient(120deg,#edf1eb,#fffdf8 55%,#e3ebe4)' }}>
          <Box>
            <Typography sx={eyebrow}>HERE WHEN YOU NEED US</Typography>
            <Typography component="h1" sx={heading}>Letâ€™s make your Little Joy experience lovely.</Typography>
            <Typography sx={bodyCopy}>Questions about choosing a toy, placing an order or finding the right gift? Send our team a note. Weâ€™ll be happy to help you find the next little thing that brings a smile.</Typography>
          </Box>
          <Box component="img" src="https://images.pexels.com/photos/4814869/pexels-photo-4814869.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Father and daughter enjoying playtime together at home" sx={{ width: '100%', height: { xs: 260, md: 340 }, objectFit: 'cover', borderRadius: '16px' }} />
        </Box>

        <Box component="section" sx={section}>
          <Typography component="h2" sx={{ ...heading, textAlign: 'center' }}>Contact Information</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(4,minmax(0,1fr))' }, gap: 1.5, mt: 2.5 }}>
            {contactDetails.map(({ title, value, href, Icon }) => <Card key={title} component="article" sx={{ minHeight: 210, border: '1px solid #cbd8ce', borderRadius: '14px', bgcolor: '#fffdf8', boxShadow: 'none' }}>
              <CardContent sx={{ p: 2.75 }}>
                <Box sx={{ display: 'grid', width: 46, height: 46, placeItems: 'center', mb: 1.5, borderRadius: '13px', bgcolor: '#e3ebe4', color: '#72533b' }}><Icon /></Box>
                <Typography component="h3" sx={{ mb: 1, color: '#493728', fontSize: 18, fontWeight: 900 }}>{title}</Typography>
                {href ? <Link href={href} sx={{ color: '#59645e', overflowWrap: 'anywhere' }}>{value}</Link> : <Typography sx={{ color: '#59645e', lineHeight: 1.65 }}>{value}</Typography>}
              </CardContent>
            </Card>)}
          </Box>
        </Box>

        <Box component="section" sx={section}>
          <Typography component="h2" sx={heading}>Our Store Area</Typography>
          <Typography sx={bodyCopy}>Weâ€™re building our little corner of the web from Kadiri, Andhra Pradesh.</Typography>
          <Box component="iframe" title="Map showing Kadiri, Andhra Pradesh" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61906.16088994294!2d78.15396774999999!3d14.12815405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb3cef4f144ae5d%3A0x358dec2a622ff177!2sKadiri%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1797310352665!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" sx={{ display: 'block', width: '100%', height: { xs: 300, md: 370 }, mt: 2, border: 0, borderRadius: '14px' }} />
        </Box>

        <Box component="section" sx={{ ...section, bgcolor: '#edf1eb' }}>
          <Typography component="h2" sx={heading}>Send Us a Message</Typography>
          <Typography sx={bodyCopy}>Share a few details below and tell us what you need help with. Fields marked required must be completed.</Typography>
          <Box component="form" id="contact-form" noValidate onSubmit={handleSubmit} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: '8px 22px', maxWidth: 900, mx: 'auto', mt: 3 }}>
            <Field label="Full Name" name="name" placeholder="Enter your full name" value={values.name} onChange={handleChange} error={errors.name} required />
            <Field label="Email Address" name="email" type="email" placeholder="Enter your email address" value={values.email} onChange={handleChange} error={errors.email} required />
            <Field label="Indian Mobile Number" name="phone" placeholder="10-digit mobile number" value={values.phone} onChange={handleChange} error={errors.phone} required prefix="+91" inputProps={{ inputMode: 'numeric', maxLength: 10, pattern: '[6-9][0-9]{9}' }} />
            <Field label="Subject" name="subject" placeholder="Enter the subject" value={values.subject} onChange={handleChange} />
            <Field label="Your Message" name="message" placeholder="Write your message here..." value={values.message} onChange={handleChange} error={errors.message} required multiline minRows={5} fullRow />
            <Button type="submit" variant="contained" sx={{ gridColumn: { xs: 1, md: '1 / -1' }, justifySelf: { xs: 'stretch', md: 'center' }, minWidth: { md: 200 }, mt: 1, px: 2.5, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Send Message</Button>
          </Box>
        </Box>

        <Box component="section" sx={{ ...section, textAlign: 'center', bgcolor: '#e3ebe4' }}>
          <Typography component="h2" sx={heading}>Need Quick Help?</Typography>
          <Typography sx={bodyCopy}>Check our frequently asked questions for quick answers.</Typography>
          <Button href="/faq" variant="contained" sx={{ mt: 1, px: 2.25, py: 1.2, bgcolor: '#72533b', color: '#fffaf2', fontWeight: 900, textTransform: 'none', '&:hover': { bgcolor: '#59412f' } }}>Visit FAQs</Button>
        </Box>
      </Box>
      <SiteFooter />
      <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}><Alert severity={notice.startsWith('Saved') ? 'success' : 'error'} variant="filled" onClose={() => setNotice('')}>{notice}</Alert></Snackbar>
    </ThemeProvider>
  );
}

function Field({ label, name, type = 'text', placeholder, value, onChange, error, required = false, fullRow = false, prefix, ...props }) {
  return (
    <Box sx={{ gridColumn: fullRow ? { xs: '1', md: '1 / -1' } : 'auto' }}>
      <Typography component="label" htmlFor={name} sx={{ display: 'block', mb: 0.75, color: '#493728', fontWeight: 800 }}>{label}:</Typography>
      <TextField id={name} name={name} type={type} placeholder={placeholder} value={value} onChange={onChange} required={required} error={Boolean(error)} helperText={error || ' '} fullWidth variant="outlined" multiline={props.multiline} minRows={props.minRows} inputProps={props.inputProps} InputProps={prefix ? { startAdornment: <InputAdornment position="start">{prefix}</InputAdornment> } : undefined} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: '#fff', '& fieldset': { borderColor: '#cbdcd2' }, '&.Mui-focused fieldset': { borderColor: '#72533b' } }, '& .MuiFormHelperText-root': { minHeight: 20, mx: 0 } }} />
    </Box>
  );
}

function SiteHeader({ query, setQuery, onSearch }) {
  const actionSx = { display: 'inline-flex', alignItems: 'center', gap: 0.6, color: '#493728', fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap', textDecoration: 'none', '&:hover': { color: '#72533b', textDecoration: 'underline' }, '& .MuiSvgIcon-root': { fontSize: 20 } };
  return (
    <Box component="header" sx={{ fontFamily: "'Nunito', Arial, sans-serif" }}>
      <Box sx={{ px: 2, py: 0.75, bgcolor: '#514638', color: '#fffaf2', textAlign: 'center', fontSize: 13, fontWeight: 800 }}>Free Shipping on Orders Above {'\u20B9'}999 | Extra 10% Off Your First Order</Box>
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
const heading = { mb: 1.5, color: '#493728', fontSize: { xs: 30, md: 38 }, fontWeight: 900, lineHeight: 1.2 };
const bodyCopy = { color: '#59645e', lineHeight: 1.8 };
const section = { my: { xs: 2, md: 2.75 }, p: { xs: 2.75, md: 4 }, border: '1px solid #d9e2da', borderRadius: '18px', bgcolor: '#fffdf8' };

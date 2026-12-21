import React, { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  InputBase,
  Link,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Search from "@mui/icons-material/Search";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";

const theme = createTheme({
  typography: {
    fontFamily: "'Nunito', Arial, sans-serif",
    button: { fontWeight: 800 },
  },
  palette: {
    primary: { main: "#72533b", dark: "#59412f" },
    background: { default: "#f1f4ef", paper: "#fffdf8" },
    text: { primary: "#403a33", secondary: "#59645e" },
  },
  shape: { borderRadius: 12 },
});

const terms = [
  [
    "Using the website",
    "Use Little Joy lawfully and respectfully. Do not attempt to disrupt the website, access restricted systems, introduce harmful code, impersonate another person, or submit unlawful, abusive or misleading material.",
  ],
  [
    "Information you provide",
    "Keep details you submit accurate and current. Do not provide another person’s personal information without permission. If a future account feature is enabled, protect its sign-in details and tell us if you suspect unauthorized access.",
  ],
  [
    "Product descriptions and images",
    "Review each listing’s description, price, age guidance and instructions before making a choice. Photos are illustrative; color, scale and details can vary across displays. Contact us if listing information seems incomplete or inconsistent.",
  ],
  [
    "Prices and availability",
    "Prices and availability shown in this sample catalog may change as the project is updated. A future live store should display the applicable total and any charges before an order is confirmed.",
  ],
  [
    "Cart and order requests",
    "Check products, quantities and contact or delivery details before proceeding. The cart currently demonstrates front-end behavior only: it does not submit an order, reserve stock or create a binding purchase.",
  ],
  [
    "Payments",
    "No live payment gateway is connected. Do not enter real card, bank or payment credentials on this website. Any future live checkout must show its accepted payment methods and payment status clearly.",
  ],
  [
    "Delivery and tracking",
    "This project does not dispatch products. In a live store, delivery options and estimated timeframes would depend on the address, stock and carrier service. Estimates may change because of circumstances outside the store’s control.",
  ],
  [
    "Returns, replacements and refunds",
    "This demonstration cannot accept returns or issue refunds. Before a real store launches, its separate return policy should explain eligible products, request deadlines, item condition, shipping responsibilities and refund timing.",
  ],
  [
    "Safe and age-appropriate play",
    "Follow each product’s age recommendations, safety notices and usage instructions. Adults should supervise children where a toy or its instructions recommend supervision, and keep packaging or small parts away from children when appropriate.",
  ],
  [
    "Website content and intellectual property",
    "Site text, branding and layout may belong to Little Joy or their respective owners. Product and stock photographs remain subject to their creators’ rights and licenses. Do not republish, sell or present site materials as your own without permission.",
  ],
  [
    "Links to other websites",
    "Links may lead to third-party websites for convenience. Little Joy does not control those sites’ content, availability or privacy practices; review their terms before using them.",
  ],
  [
    "Changes to these terms",
    "These points may be revised as the website or its features change. Updates will be posted on this page with a new revision date. Check back when using the site again.",
  ],
  [
    "Questions or concerns",
    "If you have a question about these terms or need help using the demonstration website, contact the Little Joy team.",
  ],
];

const navItems = [
  ["Home", "/"],
  ["Shop All", "/#shop"],
  ["Categories", "/#categories"],
  ["New Arrivals", "/#new-arrivals"],
  ["Offers", "/#offers"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];

export default function Terms() {
  const [query, setQuery] = useState("");
  function handleSearch(event) {
    event.preventDefault();
    if (query.trim())
      window.location.href = `/?search=${encodeURIComponent(query.trim())}`;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteHeader query={query} setQuery={setQuery} onSearch={handleSearch} />
      <Box
        component="main"
        sx={{
          bgcolor: "#f1f4ef",
          color: "#403a33",
          fontFamily: "'Nunito', Arial, sans-serif",
          px: { xs: 2, md: 6 },
          py: { xs: 2.5, md: 4 },
        }}
      >
        <Container maxWidth="xl" disableGutters>
          <Box
            component="article"
            sx={{
              overflow: "hidden",
              border: "1px solid #d9e2da",
              borderRadius: "18px",
              bgcolor: "#fffdf8",
            }}
          >
            <Box
              component="header"
              sx={{
                p: { xs: 2.5, md: "32px 42px" },
                bgcolor: "#e3ebe4",
                textAlign: "left",
              }}
            >
              <Typography
                sx={{
                  mb: 0.5,
                  color: "#766b5d",
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: ".14em",
                }}
              >
                LAST UPDATED: 16 DECEMBER 2026
              </Typography>
              <Typography
                component="h1"
                sx={{
                  mb: 1,
                  color: "#493728",
                  fontSize: { xs: 28, md: 32 },
                  fontWeight: 900,
                }}
              >
                Terms &amp; Conditions
              </Typography>
              <Typography sx={{ color: "#59645e", lineHeight: 1.75 }}>
                These numbered points explain the basic rules for browsing and
                using the Little Joy demonstration store. Please read each point
                carefully.
              </Typography>
            </Box>
            <Box
              component="ol"
              sx={{
                m: 0,
                p: { xs: "16px 18px 24px", md: "20px 42px 34px" },
                listStyle: "none",
                counterReset: "terms",
                textAlign: "left",
              }}
            >
              {terms.map(([title, description], index) => (
                <Box
                  component="li"
                  key={title}
                  sx={{
                    position: "relative",
                    py: 2,
                    pl: { xs: 4.75, md: 7.25 },
                    pr: 1,
                    borderBottom:
                      index === terms.length - 1 ? 0 : "1px solid #d9e2da",
                    "&:before": {
                      content: `'${String(index + 1).padStart(2, "0")}'`,
                      position: "absolute",
                      left: { xs: 0, md: 1.5 },
                      top: 16,
                      color: "#72533b",
                      fontWeight: 900,
                    },
                  }}
                >
                  <Typography
                    component="h2"
                    sx={{
                      mb: 0.5,
                      color: "#493728",
                      fontSize: 18,
                      fontWeight: 900,
                    }}
                  >
                    {title}
                  </Typography>
                  <Typography sx={{ color: "#59645e", lineHeight: 1.8 }}>
                    {description}
                  </Typography>
                  {index === terms.length - 1 && (
                    <Link
                      href="/contact"
                      sx={{
                        display: "inline-block",
                        mt: 1.25,
                        px: 2.25,
                        py: 1.15,
                        borderRadius: "8px",
                        bgcolor: "#72533b",
                        color: "#fffaf2",
                        fontWeight: 800,
                        textDecoration: "none",
                        "&:hover": { bgcolor: "#59412f" },
                      }}
                    >
                      Contact Little Joy →
                    </Link>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
      <SiteFooter />
    </ThemeProvider>
  );
}

function SiteHeader({ query, setQuery, onSearch }) {
  const actionSx = {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.6,
    color: "#493728",
    fontWeight: 800,
    fontSize: 14,
    whiteSpace: "nowrap",
    textDecoration: "none",
    "&:hover": { color: "#72533b", textDecoration: "underline" },
    "& .MuiSvgIcon-root": { fontSize: 20 },
  };
  return (
    <Box component="header" sx={{ fontFamily: "'Nunito', Arial, sans-serif" }}>
      <Box
        sx={{
          px: 2,
          py: 0.75,
          bgcolor: "#514638",
          color: "#fffaf2",
          textAlign: "center",
          fontSize: 13,
          fontWeight: 800,
        }}
      >
        Free Shipping on Orders Above {"\u20B9"}999 | Extra 10% Off Your First
        Order
      </Box>
      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "#fffdf8", color: "#403a33" }}
      >
        <Container maxWidth="xl" disableGutters>
          <Toolbar
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "220px minmax(260px,1fr) auto",
              },
              gap: { xs: 1.25, md: 2.5 },
              px: { xs: 2, md: 4.5 },
              py: { xs: 1.5, md: 1.875 },
            }}
          >
            <Link
              href="/"
              underline="none"
              sx={{
                color: "#72533b",
                fontWeight: 900,
                fontSize: { xs: 27, md: 32 },
                justifySelf: { xs: "center", md: "start" },
              }}
            >
              Little Joy
            </Link>
            <Box
              component="form"
              role="search"
              onSubmit={onSearch}
              sx={{
                display: "flex",
                gap: 1,
                width: "100%",
                maxWidth: 600,
                minWidth: 0,
                justifySelf: "center",
                gridRow: { xs: 2, md: "auto" },
                gridColumn: { xs: 1, md: 2 },
              }}
            >
              <InputBase
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for toys..."
                inputProps={{ "aria-label": "Search for toys" }}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  height: 46,
                  px: 1.5,
                  border: "1px solid #cbdcd2",
                  borderRadius: 2,
                  bgcolor: "#fff",
                  "& input": { p: 0, fontSize: 14 },
                  "&:focus-within": {
                    borderColor: "#72533b",
                    boxShadow: `0 0 0 2px ${alpha("#72533b", 0.14)}`,
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                startIcon={<Search />}
                sx={{
                  px: 2,
                  bgcolor: "#72533b",
                  color: "#fffaf2",
                  textTransform: "none",
                  "&:hover": { bgcolor: "#59412f" },
                }}
              >
                <Box
                  component="span"
                  sx={{ display: { xs: "none", sm: "inline" } }}
                >
                  Search
                </Box>
              </Button>
            </Box>
            <Stack
              component="nav"
              aria-label="Account links"
              direction="row"
              spacing={{ xs: 2, sm: 2.5 }}
              sx={{
                justifyContent: { xs: "center", md: "flex-end" },
                gridRow: { xs: 3, md: "auto" },
                gridColumn: { xs: 1, md: 3 },
              }}
            >
              <Link href="/login" sx={actionSx}>
                <AccountCircleOutlined />
                <Box
                  component="span"
                  sx={{ display: { xs: "none", sm: "inline" } }}
                >
                  Login
                </Box>
              </Link>
              <Link href="/wishlist" sx={actionSx}>
                <FavoriteBorder />
                <Box
                  component="span"
                  sx={{ display: { xs: "none", sm: "inline" } }}
                >
                  Wishlist
                </Box>
              </Link>
              <Link href="/cart" sx={actionSx}>
                <ShoppingCartOutlined />
                <Box
                  component="span"
                  sx={{ display: { xs: "none", sm: "inline" } }}
                >
                  Cart
                </Box>
              </Link>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Box
        component="nav"
        aria-label="Main navigation"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: { xs: "4px 10px", md: "4px 24px" },
          px: 1.5,
          py: { xs: 1, md: 1.75 },
          bgcolor: "#e6ebdf",
          borderBlock: "1px solid #d3ddcd",
        }}
      >
        {navItems.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            underline="none"
            sx={{
              px: { xs: 0.5, md: 0 },
              color: "#3f5140",
              fontSize: { xs: 12, sm: 14 },
              fontWeight: 800,
              whiteSpace: "nowrap",
              "&:hover": { color: "#76543a", textDecoration: "underline" },
            }}
          >
            {label}
          </Link>
        ))}
      </Box>
    </Box>
  );
}

function SiteFooter() {
  const groups = [
    {
      title: "Quick Links",
      links: [
        ["About Us", "/about"],
        ["Contact Us", "/contact"],
      ],
    },
    {
      title: "Customer Support",
      links: [
        ["FAQ", "/faq"],
        ["Terms & Conditions", "/terms"],
        ["Privacy Policy", "/privacy"],
      ],
    },
    {
      title: "My Account",
      links: [
        ["Login", "/login"],
        ["Sign Up", "/signup"],
        ["Forgot Password", "/forgot-password"],
        ["My Cart", "/cart"],
      ],
    },
  ];
  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 3,
        px: { xs: 2.5, md: 5 },
        py: 5,
        bgcolor: "#514638",
        color: "#fffaf2",
        fontFamily: "'Nunito', Arial, sans-serif",
      }}
    >
      {groups.map((group) => (
        <Box component="section" key={group.title} sx={{ flex: "1 1 180px" }}>
          <Typography
            component="h2"
            sx={{ mb: 1.5, color: "#fffaf2", fontSize: 18, fontWeight: 900 }}
          >
            {group.title}
          </Typography>
          <Stack spacing={0.75}>
            {group.links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                sx={{ color: "#fffaf2", "&:hover": { color: "#e3ebe4" } }}
              >
                {label}
              </Link>
            ))}
          </Stack>
        </Box>
      ))}
      <Typography
        sx={{
          width: "100%",
          mt: 2,
          pt: 2,
          borderTop: "1px solid #ffffff35",
          color: "#fffaf2",
          fontSize: 13,
        }}
      >
        {"\u00A9 2026 Little Joy. All Rights Reserved."}
      </Typography>
    </Box>
  );
}

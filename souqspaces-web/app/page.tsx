'use client';

import Link from 'next/link';
import {
  Container,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  TextField,
  Typography,
  Paper,
  Stack,
  Chip,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Search as SearchIcon,
  DirectionsCar,
  Home as HomeIcon,
  Work,
  Build,
  Security,
  VerifiedUser,
  Bolt,
  TrendingUp,
  People,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material';
import { marketplaceConfig } from '@/config/marketplace';

export default function HomePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const categories = [
    { name: 'Real Estate', icon: HomeIcon, count: '2.5K+', color: '#1976d2' },
    { name: 'Vehicles', icon: DirectionsCar, count: '1.8K+', color: '#388e3c' },
    { name: 'Services', icon: Build, count: '950+', color: '#f57c00' },
    { name: 'Jobs', icon: Work, count: '650+', color: '#7b1fa2' },
  ];

  const features = [
    { title: 'Secure Payments', desc: 'Safe transactions with escrow protection', icon: Security },
    { title: 'Verified Sellers', desc: 'All sellers are verified for your security', icon: VerifiedUser },
    { title: 'Fast Search', desc: 'Find what you need in seconds', icon: Bolt },
  ];

  const stats = [
    { value: '10K+', label: 'Active Listings', icon: TrendingUp },
    { value: '5K+', label: 'Happy Users', icon: People },
    { value: '50+', label: 'Daily Sales', icon: CheckCircle },
    { value: '99%', label: 'Satisfaction' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* ============ HERO SECTION ============ */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Title */}
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                mb: 3,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                letterSpacing: '-0.02em',
              }}
            >
              Find Your Perfect Listing
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: '600px',
                mx: 'auto',
                opacity: 0.95,
                fontWeight: 300,
                fontSize: { xs: '1rem', md: '1.25rem' },
              }}
            >
              Browse thousands of quality listings from trusted sellers across {marketplaceConfig.country}
            </Typography>
          </Box>

          {/* Search Bar */}
          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {/* Search Input */}
              <Grid sx={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  placeholder="What are you looking for?"
                  variant="outlined"
                  size="medium"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#667eea' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#f5f5f5',
                      '&:hover fieldset': {
                        borderColor: '#667eea',
                      },
                    },
                  }}
                />
              </Grid>

              {/* Category Select */}
              <Grid sx={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  select
                  defaultValue="all"
                  variant="outlined"
                  size="medium"
                  SelectProps={{
                    native: true,
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#f5f5f5',
                      '&:hover fieldset': {
                        borderColor: '#667eea',
                      },
                    },
                  }}
                >
                  <option value="all">All Categories</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="vehicles">Vehicles</option>
                  <option value="services">Services</option>
                  <option value="jobs">Jobs</option>
                </TextField>
              </Grid>
            </Grid>

            {/* Search Buttons */}
            <Grid container spacing={2}>
              <Grid sx={{ xs: 12, sm: 6 }}>
                <Link href="/listings" style={{ textDecoration: 'none' }}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Search Listings
                  </Button>
                </Link>
              </Grid>
              <Grid sx={{ xs: 12, sm: 6 }}>
                <Link href="/listings/create" style={{ textDecoration: 'none' }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    sx={{
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      borderColor: '#667eea',
                      color: '#667eea',
                      '&:hover': {
                        borderColor: '#764ba2',
                        backgroundColor: 'rgba(102, 126, 234, 0.05)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Post Your Ad
                  </Button>
                </Link>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>

      {/* ============ CATEGORIES SECTION ============ */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 800,
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              Browse by Category
            </Typography>
            <Typography variant="h6" sx={{ color: '#666', fontWeight: 300 }}>
              Find exactly what you're looking for
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Grid sx={{ xs: 12, sm: 12, md: 6, lg: 6 }} key={cat.name}>
                  <Link href={`/listings?category=${cat.name.toLowerCase().replace(' ', '_')}`} style={{ textDecoration: 'none' }}>
                    <Card
                      sx={{
                        height: '100%',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        border: '2px solid #f0f0f0',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
                          borderColor: cat.color,
                        },
                      }}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 4 }}>
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            mx: 'auto',
                            mb: 2,
                            borderRadius: 2,
                            background: `linear-gradient(135deg, ${cat.color}20 0%, ${cat.color}10 100%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Icon sx={{ fontSize: 32, color: cat.color }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                          {cat.name}
                        </Typography>
                        <Chip
                          label={cat.count}
                          size="small"
                          variant="outlined"
                          sx={{ color: cat.color, borderColor: cat.color }}
                        />
                      </CardContent>
                    </Card>
                  </Link>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* ============ FEATURES SECTION ============ */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f9f9f9' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 800,
                mb: 2,
                fontSize: { xs: '2rem', md: '2.5rem' },
              }}
            >
              Why SouqSpaces?
            </Typography>
            <Typography variant="h6" sx={{ color: '#666', fontWeight: 300 }}>
              Safe, secure, and trusted marketplace
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Grid sx={{ xs: 12, md: 4 }} key={idx}>
                  <Card
                    sx={{
                      height: '100%',
                      border: 'none',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <CardContent sx={{ textAlign: 'center', py: 4 }}>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          mx: 'auto',
                          mb: 3,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #667eea20 0%, #764ba210 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon sx={{ fontSize: 28, color: '#667eea' }} />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                        {feat.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                        {feat.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* ============ STATS SECTION ============ */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, idx) => (
              <Grid sx={{ xs: 6, md: 3 }} key={idx}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    sx={{
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ============ CTA SECTION ============ */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            Ready to Get Started?
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 4,
              opacity: 0.95,
              fontWeight: 300,
              fontSize: { xs: '1rem', md: '1.1rem' },
            }}
          >
            Join thousands of {marketplaceConfig.country}is who trust {marketplaceConfig.name}
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Link href="/auth/register" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'white',
                  color: '#667eea',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontSize: '1rem',
                  '&:hover': {
                    backgroundColor: '#f0f0f0',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
                endIcon={<ArrowForward />}
              >
                Create Account
              </Button>
            </Link>
            <Link href="/listings" style={{ textDecoration: 'none' }}>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontSize: '1rem',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderColor: 'white',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
                endIcon={<ArrowForward />}
              >
                Browse Listings
              </Button>
            </Link>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

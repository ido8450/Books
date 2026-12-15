import { FC, useState } from 'react';
import { Outlet } from '@tanstack/react-router';
import { AppBar, Toolbar, Box, Typography } from '@mui/material';
import { BookOpen } from 'lucide-react';

const AppLayout: FC = () => {
  const [refreshKey, _setRefreshKey] = useState(0);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100%',
        backgroundColor: '#f8f9fa',
        position: 'relative',
        overflow: 'hidden',
        direction: 'rtl',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          right: '10%',
          bottom: '10%',
          backgroundImage: "url('/bookslogo.png')",
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'contain',
          opacity: 0.15,
          zIndex: 0,
          pointerEvents: 'none',
          // transform: 'translateX(-20%)',
        }}
      />
      <Box
        sx={{
          p: 2,
          height: `10vh`,
          position: 'relative',
          zIndex: 1,
          direction: 'rtl',
        }}
      >
        <AppBar
          position="static"
          sx={{
            height: '10vh',
            display: 'flex',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #F3C49B 0%, #E49A61 55%, #C9783F 100%)',
            color: '#ffffff',
            boxShadow: '0 6px 18px rgba(228, 154, 97, 0.35), inset 0 1px 0 rgba(255,255,255,0.35)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            borderRadius: '32px',
            padding: '0 !important',
            direction: 'rtl',
          }}
        >
          <Toolbar
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              position: 'relative',
              padding: '0 !important',
              direction: 'rtl',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, direction: 'rtl' }}>
              <BookOpen size={30} strokeWidth={1.8} color="#ffffff" />
              <Typography
                variant="h3"
                sx={{
                  color: '#ffffff',
                  fontFamily: '"Frank Ruhl Libre", "David Libre", Georgia, serif',
                  fontSize: { xs: '26px', md: '32px' },
                  fontWeight: 700,
                  letterSpacing: '1px',
                  textShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                }}
              >
                ספרייה
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>
      <Box
        sx={{
          flex: 1,
          backgroundColor: 'transparent',
          height: `90vh`,
          position: 'relative',
          zIndex: 1,
          direction: 'rtl',
        }}
      >
        <Outlet key={refreshKey} />
      </Box>{' '}
    </Box>
  );
};

export default AppLayout;

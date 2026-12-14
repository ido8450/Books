import { FC, useState, useEffect } from 'react';
import { Box, IconButton, Fab } from '@mui/material';
import { Plus, CookingPot, ScrollText } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

const HomeFooter: FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkDevice = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return (
    <>
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'grey.100',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          position: isDesktop ? 'absolute' : 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: '10vh',
          boxSizing: 'border-box',
          width: '100%',
          direction: 'rtl',
        }}
      >
        <IconButton
          sx={{
            p: 1,
            borderRadius: 1.5,
            color: '#E49A61',
            '&:hover': {
              bgcolor: 'rgba(228, 154, 97, 0.1)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              transform: 'translateY(-1px)',
              transition: 'all 0.2s ease',
            },
          }}
          onClick={() => navigate({ to: '/books' })}
        >
          <ScrollText size={32} />
        </IconButton>

        <Fab
          onClick={() => navigate({ to: '/books' })}
          sx={{
            bgcolor: '#E49A61',
            color: 'white',
            width: 80,
            height: 80,
            transform: 'translateY(-8px)',
            boxShadow: '0 6px 16px rgba(228, 154, 97, 0.4)',
            '&:hover': {
              bgcolor: '#E49A61',
              boxShadow: '0 8px 20px rgba(228, 154, 97, 0.5)',
              transform: 'translateY(-10px)',
              transition: 'all 0.2s ease',
            },
          }}
        >
          <Plus size={40} />
        </Fab>

        <IconButton
          onClick={() => navigate({ to: '/books' })}
          sx={{
            p: 1,
            borderRadius: 1.5,
            color: '#E49A61',
            '&:hover': {
              bgcolor: 'rgba(228, 154, 97, 0.1)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              transform: 'translateY(-1px)',
              transition: 'all 0.2s ease',
            },
          }}
        >
          <CookingPot size={32} />
        </IconButton>
      </Box>
    </>
  );
};

export default HomeFooter;

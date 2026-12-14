import { FC, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import HomeFooter from '@/pages/Home/HomeFooter';

const Home: FC = () => {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour > 4 && hour < 12) {
      return 'בוקר טוב';
    } else if (hour >= 12 && hour < 17) {
      return 'צהריים טובים';
    } else if (hour >= 17 && hour < 21) {
      return 'ערב טוב';
    } else {
      return 'לילה טוב';
    }
  }, []);

  return (
    <div>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '75vh',
          bgcolor: 'transparent',
          direction: 'rtl',
          position: 'relative',
          overflow: 'auto',
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            p: 3,
            bgcolor: 'background.default',
          }}
        >
          <Typography variant="h1">
            {greeting}, {'משתמש'}!
          </Typography>
        </Box>
      </Box>

      <HomeFooter />
    </div>
  );
};

export default Home;

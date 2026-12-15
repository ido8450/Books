import { FC, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from '@tanstack/react-router';
import { Sparkles } from 'lucide-react';
import HomeFooter from '@/pages/Home/HomeFooter';
import BookCard from '@/pages/Home/BookCard';
import { Book, sampleBooks } from '@/pages/Home/books';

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

  const navigate = useNavigate();

  const handleBookClick = (book: Book) => {
    navigate({ to: '/books/$bookId', params: { bookId: book.id } });
  };

  return (
    <div>
      <Box
        sx={{
          height: '75vh',
          direction: 'rtl',
          position: 'relative',
          overflowY: 'auto',
          px: 2,
          pb: 3,
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.5,
            my: 2,
            px: 2.5,
            py: 1.5,
            borderRadius: 4,
            bgcolor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(6px)',
            borderRight: '5px solid #E49A61',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
          }}
        >
          <Sparkles size={22} color="#E49A61" />
          <Typography
            variant="h5"
            sx={{ color: '#000000', fontWeight: 700, letterSpacing: '0.3px' }}
          >
            {greeting}, {'משתמש'}!
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 2,
          }}
        >
          {sampleBooks.map((book) => (
            <BookCard key={book.id} book={book} onClick={handleBookClick} />
          ))}
        </Box>
      </Box>

      <HomeFooter />
    </div>
  );
};

export default Home;

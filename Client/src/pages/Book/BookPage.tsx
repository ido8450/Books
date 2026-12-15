import { FC } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { Navigate, useNavigate, useParams } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { sampleBooks } from '@/pages/Home/books';

const LOREM_PARAGRAPHS = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
  'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.',
];

const BookPage: FC = () => {
  const { bookId } = useParams({ strict: false }) as { bookId?: string };
  const navigate = useNavigate();
  const book = sampleBooks.find((b) => b.id === bookId);

  if (!book) {
    return <Navigate to="/" />;
  }

  return (
    <Box sx={{ height: '85vh', overflowY: 'auto', px: 2, pb: 4, direction: 'rtl' }}>
      <Button
        startIcon={<ArrowRight size={18} />}
        onClick={() => navigate({ to: '/' })}
        sx={{ my: 1.5, color: '#000000', fontWeight: 600 }}
      >
        חזרה לספרייה
      </Button>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 4 },
          borderRadius: 4,
          bgcolor: 'rgba(255, 255, 255, 0.9)',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
        }}
      >
        <Box
          component="img"
          src={book.coverUrl}
          alt={book.title}
          sx={{
            width: { xs: '60%', md: 240 },
            alignSelf: { xs: 'center', md: 'flex-start' },
            aspectRatio: '2 / 3',
            objectFit: 'cover',
            borderRadius: 2,
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.2)',
            bgcolor: 'grey.100',
            flexShrink: 0,
          }}
        />
        <Box sx={{ flex: 1 }}>
          <Typography variant="h1" sx={{ color: '#000000', fontSize: '30px', mb: 0.5 }}>
            {book.title}
          </Typography>
          <Typography variant="h3" sx={{ color: '#E49A61', mb: 3 }}>
            {book.author}
          </Typography>
          <Box sx={{ direction: 'ltr', textAlign: 'left' }}>
            {LOREM_PARAGRAPHS.map((p, i) => (
              <Typography key={i} variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
                {p}
              </Typography>
            ))}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default BookPage;

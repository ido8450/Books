import { FC } from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material';
import { Book } from '@/pages/Home/books';

interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
}

const BookCard: FC<BookCardProps> = ({ book, onClick }) => (
  <Card
    sx={{
      height: '100%',
      borderRadius: 3,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 6px 16px rgba(228, 154, 97, 0.3)',
      },
    }}
  >
    <CardActionArea
      onClick={() => onClick(book)}
      sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
    >
      <CardContent sx={{ textAlign: 'right', p: 1.5, pb: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.3 }} noWrap title={book.title}>
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap title={book.author}>
          {book.author}
        </Typography>
      </CardContent>
      <CardMedia
        component="img"
        image={book.coverUrl}
        alt={book.title}
        loading="lazy"
        sx={{ aspectRatio: '2 / 3', objectFit: 'cover', bgcolor: 'grey.100', mt: 'auto' }}
      />
    </CardActionArea>
  </Card>
);

export default BookCard;

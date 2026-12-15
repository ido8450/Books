export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
}

// Sample data until books are loaded from the server.
const cover = (isbn: string) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

export const sampleBooks: Book[] = [
  { id: '1', title: '1984', author: "ג'ורג' אורוול", coverUrl: cover('9780451524935') },
  { id: '2', title: 'הארי פוטר ואבן החכמים', author: "ג'יי קיי רולינג", coverUrl: cover('9780590353427') },
  { id: '3', title: 'ההוביט', author: 'ג׳.ר.ר. טולקין', coverUrl: cover('9780547928227') },
  { id: '4', title: 'הנסיך הקטן', author: 'אנטואן דה סנט-אכזופרי', coverUrl: cover('9780156012195') },
  { id: '5', title: 'האלכימאי', author: 'פאולו קואלו', coverUrl: cover('9780062315007') },
  { id: '6', title: 'קיצור תולדות האנושות', author: 'יובל נח הררי', coverUrl: cover('9780062316097') },
  { id: '7', title: 'גאווה ודעה קדומה', author: "ג'יין אוסטין", coverUrl: cover('9780141439518') },
  { id: '8', title: 'דיונה', author: 'פרנק הרברט', coverUrl: cover('9780441172719') },
  { id: '9', title: 'אל תיגע בזמיר', author: 'הרפר לי', coverUrl: cover('9780061120084') },
  { id: '10', title: 'גטסבי הגדול', author: "פ. סקוט פיצג'רלד", coverUrl: cover('9780743273565') },
  { id: '11', title: 'שר הטבעות', author: 'ג׳.ר.ר. טולקין', coverUrl: cover('9780544003415') },
  { id: '12', title: 'התפסן בשדה השיפון', author: "ג'יי די סלינג'ר", coverUrl: cover('9780316769488') },
];

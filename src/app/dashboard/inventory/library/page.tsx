
'use client';

import * as React from 'react';
import {
  BookOpen,
  PlusCircle,
  Search,
  MoreHorizontal,
  ArrowRightLeft,
  Trash2,
  Edit,
  FileUp,
  ListFilter,
  Users,
  AlertTriangle,
  BookCopy,
  FileText,
  FileSpreadsheet,
} from 'lucide-react';
import Image from 'next/image';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const initialBooks = [
  {
    id: 1,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    status: 'Available',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-06-112008-4',
    loanedTo: null,
    dueDate: null,
  },
  {
    id: 2,
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    status: 'Loaned Out',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-452-28423-4',
    loanedTo: 'Amina Zulu',
    dueDate: '2024-07-20',
  },
  {
    id: 3,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    status: 'Available',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-7432-7356-5',
    loanedTo: null,
    dueDate: null,
  },
  {
    id: 4,
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    genre: 'Science',
    status: 'Loaned Out',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-553-38016-3',
    loanedTo: 'Bwalya Chanda',
    dueDate: '2024-07-10', // This book is overdue
  },
   {
    id: 5,
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    genre: 'Non-Fiction',
    status: 'Available',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-06-231609-7',
    loanedTo: null,
    dueDate: null,
  },
  {
    id: 6,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    status: 'Loaned Out',
    imageUrl: 'https://placehold.co/300x400.png',
    aiHint: 'book cover',
    isbn: '978-0-618-00221-4',
    loanedTo: 'Chisomo Phiri',
    dueDate: '2024-08-01',
  },
];

type Book = (typeof initialBooks)[0];

const statusColors: { [key: string]: string } = {
  Available: 'bg-green-100 text-green-800',
  'Loaned Out': 'bg-blue-100 text-blue-800',
  Overdue: 'bg-red-100 text-red-800',
};

const getBookStatus = (book: Book): 'Available' | 'Loaned Out' | 'Overdue' => {
    if (book.status === 'Available') return 'Available';
    if (book.dueDate && new Date(book.dueDate) < new Date()) {
        return 'Overdue';
    }
    return 'Loaned Out';
}

function BookForm({ book, onSave, onCancel }: { book?: Book | null, onSave: (data: any) => void, onCancel: () => void }) {
    const [formData, setFormData] = React.useState({
        title: book?.title || '',
        author: book?.author || '',
        genre: book?.genre || '',
        isbn: book?.isbn || '',
        description: '' // Assuming description is not in initial data
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="grid gap-2">
                <Label htmlFor="title">Book Title</Label>
                <Input id="title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="author">Author</Label>
                    <Input id="author" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="genre">Genre</Label>
                     <Select value={formData.genre} onValueChange={value => setFormData({...formData, genre: value})}>
                        <SelectTrigger id="genre">
                            <SelectValue placeholder="Select genre" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Fiction">Fiction</SelectItem>
                            <SelectItem value="Non-Fiction">Non-Fiction</SelectItem>
                            <SelectItem value="Science">Science</SelectItem>
                            <SelectItem value="Fantasy">Fantasy</SelectItem>
                            <SelectItem value="Dystopian">Dystopian</SelectItem>
                            <SelectItem value="Biography">Biography</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="isbn">ISBN</Label>
                <Input id="isbn" value={formData.isbn} onChange={e => setFormData({...formData, isbn: e.target.value})} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Brief summary of the book..." />
            </div>
             <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save Book</Button>
            </DialogFooter>
        </form>
    );
}

function CheckInOutForm({ book, onConfirm, onCancel }: { book: Book, onConfirm: (studentName: string) => void, onCancel: () => void }) {
    const [studentName, setStudentName] = React.useState('');
    const status = getBookStatus(book);

    if (status !== 'Available') {
        return (
             <div className="py-4 space-y-4">
                <p>This book is currently loaned to <span className="font-semibold">{book.loanedTo}</span>.</p>
                <p>Due Date: <span className="font-semibold">{book.dueDate ? new Date(book.dueDate).toLocaleDateString() : 'N/A'}</span></p>
                 <DialogFooter className="pt-4">
                    <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                    <Button type="button" onClick={() => onConfirm('')}>Mark as Returned</Button>
                </DialogFooter>
             </div>
        );
    }
    
    return (
        <form onSubmit={(e) => { e.preventDefault(); onConfirm(studentName);}} className="py-4 space-y-4">
            <div className="grid gap-2">
                <Label htmlFor="studentName">Student Name</Label>
                <Input id="studentName" value={studentName} onChange={e => setStudentName(e.target.value)} placeholder="Enter student's full name" required />
            </div>
            <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button type="submit" disabled={!studentName}>Check Out</Button>
            </DialogFooter>
        </form>
    );
}


export default function LibraryPage() {
  const { toast } = useToast();
  const [books, setBooks] = React.useState(initialBooks);
  const [selectedBook, setSelectedBook] = React.useState<Book | null>(null);
  const [isAddEditDialogOpen, setIsAddEditDialogOpen] = React.useState(false);
  const [isCheckInOutDialogOpen, setIsCheckInOutDialogOpen] = React.useState(false);
  
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilters, setStatusFilters] = React.useState<string[]>([]);
  
  const uniqueStatuses = ['Available', 'Loaned Out', 'Overdue'];

  const filteredBooks = React.useMemo(() => {
    return books.map(book => ({...book, status: getBookStatus(book)}))
    .filter(book => {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = 
            book.title.toLowerCase().includes(searchLower) ||
            book.author.toLowerCase().includes(searchLower);
        
        const matchesStatus = statusFilters.length === 0 || statusFilters.includes(book.status);

        return matchesSearch && matchesStatus;
    });
  }, [books, searchTerm, statusFilters]);
  
  const kpiData = React.useMemo(() => {
        const currentBooks = books.map(book => ({...book, status: getBookStatus(book)}));
        return [
            { title: 'Total Books', value: currentBooks.length, icon: BookOpen },
            { title: 'Books Loaned Out', value: currentBooks.filter(b => b.status === 'Loaned Out' || b.status === 'Overdue').length, icon: Users },
            { title: 'Overdue Books', value: currentBooks.filter(b => b.status === 'Overdue').length, icon: AlertTriangle },
            { title: 'Book Genres', value: new Set(currentBooks.map(b => b.genre)).size, icon: BookCopy },
        ]
    }, [books]);

  const handleSaveBook = (formData: Omit<Book, 'id' | 'status' | 'imageUrl' | 'aiHint' | 'loanedTo' | 'dueDate'>) => {
    if (selectedBook) {
      setBooks(books.map(book => book.id === selectedBook.id ? { ...selectedBook, ...formData } : book));
      toast({ title: 'Book Updated', description: `"${formData.title}" has been updated.` });
    } else {
      const newBook: Book = { 
          ...formData, 
          id: Date.now(), 
          status: 'Available', 
          imageUrl: 'https://placehold.co/300x400.png', 
          aiHint: 'book cover',
          loanedTo: null,
          dueDate: null,
      };
      setBooks([newBook, ...books]);
      toast({ title: 'Book Added', description: `"${formData.title}" has been added to the library.` });
    }
    setIsAddEditDialogOpen(false);
    setSelectedBook(null);
  };
  
  const handleDelete = (book: Book) => {
    if(confirm(`Are you sure you want to delete "${book.title}"?`)) {
      setBooks(books.filter(b => b.id !== book.id));
      toast({ variant: 'destructive', title: 'Book Deleted', description: `"${book.title}" has been removed from the library.`});
    }
  };
  
  const openDialog = (dialog: 'edit' | 'checkInOut' , book: Book) => {
    setSelectedBook(book);
    if(dialog === 'edit') setIsAddEditDialogOpen(true);
    if(dialog === 'checkInOut') setIsCheckInOutDialogOpen(true);
  }

  const handleCheckInOut = (studentName: string) => {
    if (!selectedBook) return;

    if (getBookStatus(selectedBook) === 'Available') {
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14); // 2 week loan period
        setBooks(books.map(b => b.id === selectedBook.id ? { ...b, status: 'Loaned Out', loanedTo: studentName, dueDate: dueDate.toISOString().split('T')[0] } : b));
        toast({ title: 'Book Checked Out', description: `"${selectedBook.title}" loaned to ${studentName}.`});
    } else {
        setBooks(books.map(b => b.id === selectedBook.id ? { ...b, status: 'Available', loanedTo: null, dueDate: null } : b));
        toast({ title: 'Book Returned', description: `"${selectedBook.title}" has been returned.`});
    }

    setIsCheckInOutDialogOpen(false);
    setSelectedBook(null);
  }
  
  const toggleFilter = (filterList: string[], setFilterList: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
        setFilterList(
            filterList.includes(value)
                ? filterList.filter(item => item !== value)
                : [...filterList, value]
        );
  };
  
  const handleExport = (type: 'PDF' | 'CSV') => {
    toast({
        title: `Exporting to ${type}`,
        description: `Your library data is being exported.`,
    });
    if (type === 'CSV') {
        const csvHeader = "ID,Title,Author,Genre,Status,ISBN,Loaned To,Due Date\n";
        const csvRows = books.map(b => 
            [b.id, `"${b.title}"`, `"${b.author}"`, b.genre, getBookStatus(b), b.isbn, `"${b.loanedTo || ''}"`, `"${b.dueDate || ''}"`].join(',')
        ).join('\n');
        const csvContent = csvHeader + csvRows;
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'library_inventory.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } else if (type === 'PDF') {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text('Library Inventory', 14, 22);
        doc.setFontSize(11);
        doc.setTextColor(100);
        const dateStr = `Report generated on: ${new Date().toLocaleDateString()}`;
        doc.text(dateStr, 14, 30);

        const columns = ["Title", "Author", "Genre", "Status", "Loaned To", "Due Date"];
        const rows = filteredBooks.map(book => [
            book.title,
            book.author,
            book.genre,
            book.status,
            book.loanedTo || 'N/A',
            book.dueDate ? new Date(book.dueDate).toLocaleDateString() : 'N/A'
        ]);

        autoTable(doc, {
            startY: 40,
            head: [columns],
            body: rows,
            theme: 'striped',
            headStyles: { fillColor: [37, 99, 235] },
        });
        doc.save('library-inventory.pdf');
    }
  };


  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">Library Inventory</h1>
          <p className="text-muted-foreground">Manage your collection of books and learning materials.</p>
        </div>
        <div className="flex gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <FileUp className="h-4 w-4" />
                        Export
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => handleExport('PDF')}>
                        <FileText className="mr-2 h-4 w-4" />
                        Export to PDF
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => handleExport('CSV')}>
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Export to CSV
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          <Button onClick={() => { setSelectedBook(null); setIsAddEditDialogOpen(true); }}>
            <PlusCircle className="h-4 w-4" />
            Add Book
          </Button>
        </div>
      </div>
      
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi) => (
            <Card key={kpi.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-3xl font-bold">{kpi.value}</div>
                </CardContent>
            </Card>
            ))}
        </div>
      
       <Card>
          <CardHeader className="flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="grid gap-1">
                <CardTitle>Book Collection</CardTitle>
                <CardDescription>
                    Browse and manage all books in the library.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <div className="relative flex-1 md:grow-0">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search by title or author..."
                        className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                        <ListFilter className="h-4 w-4" />
                        Filter
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                    <DropdownMenuSeparator/>
                    {uniqueStatuses.map(status => (
                        <DropdownMenuCheckboxItem key={status} checked={statusFilters.includes(status)} onCheckedChange={() => toggleFilter(statusFilters, setStatusFilters, status)}>
                            {status}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredBooks.map((book) => (
                    <Card key={book.id} className="flex flex-col">
                        <CardHeader className="p-0">
                            <Image
                                src={book.imageUrl}
                                alt={book.title}
                                width={300}
                                height={400}
                                className="aspect-[3/4] w-full object-cover rounded-t-lg"
                                data-ai-hint={book.aiHint}
                            />
                        </CardHeader>
                        <CardContent className="flex flex-1 flex-col p-4">
                            <div className="flex-1 space-y-1">
                                <h3 className="font-semibold">{book.title}</h3>
                                <p className="text-sm text-muted-foreground">{book.author}</p>
                                <p className="text-xs text-muted-foreground">{book.genre}</p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center p-4 pt-0">
                            <Badge variant="secondary" className={statusColors[getBookStatus(book)]}>{getBookStatus(book)}</Badge>
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onSelect={() => openDialog('checkInOut', book)}>
                                        <ArrowRightLeft className="mr-2 h-4 w-4" />
                                        Check In / Out
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => openDialog('edit', book)}>
                                        <Edit className="mr-2 h-4 w-4" /> Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="text-red-600" onSelect={() => handleDelete(book)}>
                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                        </CardFooter>
                    </Card>
                ))}
            </div>
          </CardContent>
       </Card>
      
       {/* Add/Edit Book Dialog */}
       <Dialog open={isAddEditDialogOpen} onOpenChange={(open) => { setIsAddEditDialogOpen(open); if(!open) setSelectedBook(null); }}>
          <DialogContent className="sm:max-w-xl">
              <DialogHeader>
                  <DialogTitle>{selectedBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
                  <DialogDescription>
                      {selectedBook ? `Update the details for ${selectedBook.title}.` : 'Enter the details for the new book.'}
                  </DialogDescription>
              </DialogHeader>
              <BookForm book={selectedBook} onSave={handleSaveBook} onCancel={() => { setIsAddEditDialogOpen(false); setSelectedBook(null); }} />
          </DialogContent>
      </Dialog>
      
      {/* Check In/Out Dialog */}
      {selectedBook && (
        <Dialog open={isCheckInOutDialogOpen} onOpenChange={(open) => { setIsCheckInOutDialogOpen(open); if(!open) setSelectedBook(null); }}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{getBookStatus(selectedBook) === 'Available' ? 'Check Out Book' : 'Return Book'}</DialogTitle>
                    <DialogDescription>
                        {getBookStatus(selectedBook) === 'Available' ? `Loan "${selectedBook.title}" to a student.` : `Mark "${selectedBook.title}" as returned.`}
                    </DialogDescription>
                </DialogHeader>
                <CheckInOutForm book={selectedBook} onConfirm={handleCheckInOut} onCancel={() => { setIsCheckInOutDialogOpen(false); setSelectedBook(null); }} />
            </DialogContent>
        </Dialog>
      )}

    </div>
  );
}

    

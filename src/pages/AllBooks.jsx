import { use } from "react";
import BookCard from "../ui/BookCard";

const bookPromise = fetch('/booksData.json').then(res => res.json())

const AllBooks = () => {
    const books = use(bookPromise)

    return (
        <div>
            <h3 className="text-center text-5xl font-bold">Books</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-6">
                {
                    books.map((book, ind)=> <BookCard key={ind} book={book} />)
                }
            </div>
        </div>
    );
};

export default AllBooks;
import { Link } from "react-router";

const BookCard = ({ book }) => {
  return (
    <Link
      to={`book-details/${book.bookId}`}
      className="card bg-base-100 border border-gray-200 rounded-2xl p-6 shadow-none w-full "
    >
      {/* Book Image */}
      <figure className="bg-base-200 rounded-2xl h-60 p-5">
        <img
          src={book.image}
          alt={book.bookName}
          className="h-full w-full object-contain"
        />
      </figure>

      {/* Book Information */}
      <div className="mt-6">
        {/* Categories/ tags */}
        <div className="flex gap-3 mb-4">
          {book.tags.map((tag, ind) => (
            <span
              key={ind}
              className="badge badge-ghost bg-green-50 text-green-600 border-none px-4 py-4 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Book Title */}
        <h2 className="text-2xl font-bold font-serif mb-3">{book.bookName}</h2>

        {/* Author */}
        <p className="text-gray-600 mb-5">By : {book.author}</p>

        <div className="border-t border-dashed border-gray-300 pt-5 flex justify-between items-center">
          {/* Categories */}
          <span className="text-gray-700">{book.category}</span>

          <div className="flex items-center gap-3">
            <span className="text-gray-700">{book.rating}</span>
            <span className="text-2xl cursor-pointer">☆</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;

import { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContex } from "../contex/BookContex";

const BookDetails = () => {
  const allBooks = useLoaderData();
  const { ID } = useParams();
  const book = allBooks.find((bok) => bok.bookId === Number(ID));

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = book;

  const { handleReadLists,  handleWishLists, } = useContext(BookContex);
   

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {/* Book Image */}
        <div className="bg-base-200 rounded-2xl flex items-center justify-center p-8 min-h-87.5 md:min-h-120">
          <img
            src={image}
            alt={bookName}
            className="max-h-105 w-full object-contain"
          />
        </div>

        {/* Book Information */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold font-serif">
            {bookName}
          </h1>

          <p className="text-base-content/70">By : {author}</p>

          <div className="border-t border-base-300 pt-3">
            <p className="font-medium">{category}</p>
          </div>

          {/* Review */}
          <div className="border-t border-base-300 pt-4">
            <p className="text-sm leading-6 text-base-content/70">
              <span className="font-bold text-base-content">Review :</span>
              {review}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-3 border-b border-base-300 pb-5">
            <span className="font-bold text-sm">Tag</span>

            {tags.map((tag, index) => (
              <span
                key={index}
                className="badge badge-ghost bg-green-50 text-green-600 border-none"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Book Details */}
          <div className="space-y-3 text-sm">
            <div className="flex gap-3">
              <span className="w-36 text-base-content/60">
                Number of Pages:
              </span>
              <span className="font-semibold">{totalPages}</span>
            </div>

            <div className="flex gap-3">
              <span className="w-36 text-base-content/60">Publisher:</span>
              <span className="font-semibold">{publisher}</span>
            </div>

            <div className="flex gap-3">
              <span className="w-36 text-base-content/60">
                Year of Publishing:
              </span>
              <span className="font-semibold">{yearOfPublishing}</span>
            </div>

            <div className="flex gap-3">
              <span className="w-36 text-base-content/60">Rating:</span>
              <span className="font-semibold">{rating}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 pt-3">
            <button
              onClick={() => handleReadLists(book)}
              className="btn btn-outline px-8"
            >
              Read
            </button>

            <button 
            onClick={() => handleWishLists(book)}
            className="btn bg-[#50B1C9] hover:bg-[#3D9CB4] text-white border-none px-8">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

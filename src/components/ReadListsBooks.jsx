import { useEffect, useState } from "react";
import {
  HiOutlineDocumentReport,
  HiOutlineLocationMarker,
  HiOutlineUsers,
} from "react-icons/hi";
import { Link } from "react-router";

const ReadListsBooks = ({ readLists, sortingType }) => {
  const [filterByPages, setFilterByPages] = useState(readLists);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "pages") {
        const sortedData = [...readLists].sort(
          (a, b) => a.totalPages - b.totalPages,
        );
        setFilterByPages(sortedData);
      } else if (sortingType === "rating") {
        const sortedData = [...readLists].sort((a, b) => a.rating - b.rating);
        setFilterByPages(sortedData);
      } else if ((sortingType = "year")) {
        const sortedData = [...readLists].sort(
          (a, b) => a.yearOfPublishing - b.yearOfPublishing,
        );
        setFilterByPages(sortedData);
      }
    }
  }, [sortingType, readLists]);

  if (filterByPages.length === 0) {
    return (
      <div className="text-center min-h-[50vh] flex items-center justify-center bg-[#F3F3F3] ">
        <h2 className="text-4xl font-bold">No Read Lists Found</h2>
      </div>
    );
  }
  return (
    <>
      <div className="space-y-6">
        {filterByPages.map((book) => (
          <div
            key={book.id}
            className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-2xl border border-gray-200 p-4 sm:p-6 md:flex-row"
          >
            {/* Image */}
            <div className="flex shrink-0 items-center justify-center rounded-2xl bg-[#F3F3F3] p-6 md:w-64">
              <img
                src={book.image}
                alt="Book cover"
                className="h-48 object-contain"
              />
            </div>

            {/* Details */}
            <div className="min-w-0 flex-1 text-gray-600">
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#131313]">
                {book.bookName}
              </h3>
              <p className="mt-3 font-medium text-gray-700">
                By : {book.author}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-bold text-[#131313]">Tag</span>
                {book.tags.map((tag, ind) => (
                  <span
                    key={ind}
                    className="rounded-full bg-[#23BE0A]/5 px-4 py-2 font-medium text-[#23BE0A]"
                  >
                    # {tag}
                  </span>
                ))}

                <span className="flex items-center gap-2">
                  <HiOutlineLocationMarker className="h-6 w-6 shrink-0" />
                  Year of Publishing:{book.yearOfPublishing}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <span className="flex items-center gap-2">
                  <HiOutlineUsers className="h-6 w-6 shrink-0" />
                  Publisher: {book.publisher}
                </span>
                <span className="flex items-center gap-2">
                  <HiOutlineDocumentReport className="h-6 w-6 shrink-0" />
                  Page {book.totalPages}
                </span>
              </div>

              <hr className="my-5 border-gray-200" />

              <div className="flex flex-wrap gap-3">
                <span className="rounded-full bg-[#328EFF]/15 px-5 py-3 text-[#328EFF]">
                  Category: {book.category}
                </span>
                <span className="rounded-full bg-[#FFAC33]/15 px-5 py-3 text-[#FFAC33]">
                  Rating:{book.rating}
                </span>
                <Link
                  to={`/book-details/${book.bookId}`}
                  className="rounded-full bg-[#23BE0A] px-6 py-3 font-semibold text-white"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ReadListsBooks;

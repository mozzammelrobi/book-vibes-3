import { createContext, useState } from "react";

export const BookContex = createContext();
const BookProvider = ({ children }) => {
  const [readLists, setReadLists] = useState([]);

  const handleReadLists = (currentbook) => {
    const isExistBook = readLists.find(
      (bok) => bok.bookId === currentbook.bookId,
    );

    if (isExistBook) {
      alert("book is already exist");
      return;
    } else {
      setReadLists([...readLists, currentbook]);
    }
    console.log(readLists)
  };

  const data = {
    handleReadLists,
    setReadLists,
    readLists,
  };

  return <BookContex.Provider value={data}>{children}</BookContex.Provider>;
};

export default BookProvider;

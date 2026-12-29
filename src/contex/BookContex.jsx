import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContex = createContext();

const BookProvider = ({ children }) => {
  const [readLists, setReadLists] = useState([]);
  const [wishLists, setWishLists] = useState([]);

  const handleReadLists = (currentbook) => {
    const isExistBook = readLists.find(
      (bok) => bok.bookId === currentbook.bookId,
    );

    if (isExistBook) {
      toast.error("book is already exist in Read Lists");
      return;
    } else {
      setReadLists([...readLists, currentbook]);
      toast.success("Successfully added to the read lists")
    }
  };

  const handleWishLists = (currentbook) => {
  
    const isExistToReadLists = readLists.find(book => book.bookId === currentbook.bookId)
    if(isExistToReadLists){
      toast.error("already exist to read list")
      return;
    }

    const isExistToWishList = wishLists.find(
      (bok) => bok.bookId === currentbook.bookId,
    );
    if (isExistToWishList) {
      toast.error("Exist to wish lists ");
      return;
    } else {
      setWishLists([...wishLists, currentbook]);
      toast.success("successfully added to the wish Lists")
    }
  };

  const data = {
    handleReadLists,
    handleWishLists,
    setReadLists,
    setWishLists,
    readLists,
    wishLists,
  };

  return <BookContex.Provider value={data}>{children}</BookContex.Provider>;
};

export default BookProvider;

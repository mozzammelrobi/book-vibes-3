import React, { useContext, useState } from "react";
import { BookContex } from "../contex/BookContex";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadListsBooks from "../components/ReadListsBooks";
import WishListsBooks from "../components/WishListsBooks";

const ListedBooks = () => {
  const { readLists, wishLists } = useContext(BookContex);
  const [sortingType, setSortingType] = useState("");
  // console.log(sortingType);

  return (
    <div>
      <div className="mt-9 mb-14">
        <div className="mx-auto w-full max-w-6xl px-2 sm:px-4">
          {/* Title box */}
          <div className="rounded-2xl bg-[#F3F3F3] px-4 py-6 text-center sm:py-8">
            <h2 className="text-2xl font-bold text-[#131313] sm:text-3xl">
              Books
            </h2>
          </div>

          {/* Sort By button */}
          <div className="mt-6 flex justify-center">
            <div className="dropdown dropdown-center">
              <div
                tabIndex={0}
                role="button"
                className="btn h-auto gap-4 rounded-lg border-none bg-[#23BE0A] px-5 py-3 text-base font-semibold text-white shadow-none"
              >
                Sort By
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 9l7 7 7-7"
                  />
                </svg>
              </div>
              <ul
                tabIndex={-1}
                className="menu dropdown-content bg-base-100 rounded-box z-40 mt-2 w-52 p-2 shadow"
              >
                <li onClick={() => setSortingType("rating")}>
                  <a>Rating</a>
                </li>
                <li onClick={() => setSortingType("pages")}>
                  <a>Number of Pages</a>
                </li>
                <li onClick={() => setSortingType("year")}>
                  <a>Published Year</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlists Books</Tab>
        </TabList>

        <TabPanel>
          <ReadListsBooks readLists={readLists} sortingType={sortingType} />
        </TabPanel>
        <TabPanel>
          <WishListsBooks wishLists={wishLists} sortingType={sortingType} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;

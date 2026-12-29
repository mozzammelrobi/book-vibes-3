import { Link } from "react-router";
import bannerImg from "../assets/banner.png";

const Banner = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-2 sm:px-4">
      <div className="flex flex-col-reverse items-center gap-10 rounded-3xl bg-[#F3F3F3] px-6 py-10 sm:px-10 md:flex-row md:justify-between md:py-16 lg:px-24 lg:py-20">
        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="font-['Playfair_Display'] text-3xl font-bold leading-snug text-[#131313] sm:text-4xl lg:text-5xl lg:leading-normal">
            Books to freshen up <br className="hidden sm:block" />
            your bookshelf
          </h1>
          <Link
            to="/listed-books"
            className="btn mt-6 h-auto rounded-lg border-none bg-[#23BE0A] px-6 py-4 text-base font-semibold text-white shadow-none lg:mt-10"
          >
            View The List
          </Link>
        </div>

        {/* Book image: put your file at public/book.png */}
        <img
          src={bannerImg}
          alt="The Dating Playbook for Men book cover"
          className="w-40 shrink-0 sm:w-52 lg:mr-16 lg:w-60"
        />
      </div>
    </div>
  );
};

export default Banner;

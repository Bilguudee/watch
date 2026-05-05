import Image from "next/image";
import Link from "next/link";
export default function Body() {
  return (
    <>
      <div className="w-[100vw] h-[70vh] relative">
        <img
          src="new.webp"
          alt=""
          className="w-[100vw] h-[70vh] object-cover brightness-75"
        />
        <div className="flex flex-col justify-center items-center absolute inset-0">
          <p className="text-[30px]">WHERE A NEW WORLD BEGINS</p>
          <p className="font-extrabold text-[80px]">New whathes 2026</p>
        </div>
      </div>
      <div className="w-[100vw] h-[80vh] bg-white flex flex-col justify-center items-center">
        <img src="logo.jpeg" alt="" className="w-[5vw] h-[8vh] mt-4" />
        <br />
        <p className="text-yellow-600 font-extrabold text-5xl">
          Maison celebrates a century of
        </p>
        <p className="text-yellow-600 font-extrabold text-5xl">
          watchmaking accomplishments and
        </p>
        <p className="text-yellow-600 font-extrabold text-5xl">
          paves the way for future triumphs.
        </p>
        <br />
        <p className="text-gray-600 text-[23px]">
          Materials science, dial-making artistry and horological performance:
          the watches
        </p>
        <p className="text-gray-600 text-[23px]">
          presented this year enshrine technical excellence, immortalize dreams
          come true and
        </p>
        <p className="text-gray-600 text-[23px]">
          shape the watchmaking emotions of tomorrow. Through these timepieces,
          the brand
        </p>
        <p className="text-gray-600 text-[23px]">
          ushers in a new era of achievement and innovation, stamped with an
          even more exacting
        </p>
        <p className="text-gray-600 text-[23px]">
          Superlative Chronometer certification symbolized, as ever, by the
          green seal.
        </p>
      </div>
      <div className="w-[100vw] h-[5vh] bg-white flex">
        <p className="text-black text-2xl font-extrabold ml-20">NEW ARRIVALS</p>
        <div className="w-[75vw] h-[3vh] border-[2px] border-b-black border-l-white border-t-white border-r-white"></div>
      </div>
      <div className="w-[100vw] h-[50vh] flex bg-white gap-6">
        <Link href="menu1">
          <img src="sky.png" alt="" className="w-[28vw] h-[33vh] ml-20 mt-10" />
        </Link>
        <Link href="menu2">
          <img src="sub.png" alt="" className="w-[28vw] h-[33vh]  mt-10" />
        </Link>
        <Link href="menu3">
          <img src="date.png" alt="" className="w-[28vw] h-[33vh]  mt-10" />
        </Link>
      </div>
    </>
  );
}

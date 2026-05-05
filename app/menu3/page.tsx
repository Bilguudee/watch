import Image from "next/image";
import Link from "next/link";
export default function menu3() {
  return (
    <>
      <div className="w-[100vw] h-[10vh] bg-white flex">
        <div className="w-[30vw] h-[10vh] flex justify-center items-center gap-4 text-black text-[12px]">
          <p>Нүүр</p>
          <p>Бидний тухай</p>
          <p>Үйлчилгээ</p>
          <p>Холбоо барих</p>
        </div>
        <div className="w-[40vw] h-[8vh] flex justify-center items-center">
          <img src="logo.jpeg" alt="" className="w-[5vw] h-[8vh] mt-4" />
        </div>
        <div className="w-[30vw] h-[10vh] flex justify-center items-center gap-10 text-black font-extrabold">
          <p>Хайлт</p>
          <p>Салбарын байршил</p>
          <p>Дуртай</p>
        </div>
      </div>
      <div className="w-[100vw] h-[90vh]">
        <img src="menu3.png" alt="" className="w-full h-full" />
      </div>
    </>
  );
}

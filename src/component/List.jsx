
export default function List() {
    return (
        <div className="w-full h-[46px] mt-[70px] lg:flex items-center justify-between md:flex">
            <div>
                <h2 className="text-4xl text-[#091540] font-bold ml-[5px] dark:text-[#FBFDFE] ">Extensions List</h2>
            </div>
            <div className="w-[280px] flex justify-between">
                <button className="bg-[#C7231A] w-[64px] h-[46px] text-white rounded-full text-[20px] shadow-[#b3becc] dark:bg-[#F25C54]">All</button>
                <button className="w-[95px] h-[46px] bg-[#FBFDFE] text-[#091540] rounded-full text-[20px] shadow-[#b3becc] dark:bg-[#2F364B] dark:text-[#FBFDFE]">Active</button>
                <button className="w-[95px] h-[46px] bg-[#FBFDFE] text-[#091540] rounded-full text-[20px] shadow-[#b3becc] dark:bg-[#2F364B] dark:text-[#FBFDFE]">Inactive</button>
            </div>
        </div>
    )
}

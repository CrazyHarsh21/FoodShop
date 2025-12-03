import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerBold } from "react-icons/pi";


const Categories = [
    {
        id : 1,
        name : 'All',
        image : <TiThSmallOutline className="w-[60px] h-[60px]" />

    },
    {
        id : 2,
        name : 'breakfast',
        image : <MdOutlineFreeBreakfast className="w-[60px] h-[60px]" />

    },
    {
        id : 3,
        name : 'soups',
        image : <LuSoup className="w-[60px] h-[60px]" />

    },
    {
        id : 4,
        name : 'pasta',
        image : <GiNoodles className="w-[60px] h-[60px]" />

    },
    {
        id : 5,
        name : 'main_course',
        image : <GiForkKnifeSpoon className="w-[60px] h-[60px]" />

    },
    {
        id : 6,
        name : 'pizza',
        image : <GiFullPizza className="w-[60px] h-[60px]" />

    },
     {
        id : 7,
        name : 'burger',
        image : <PiHamburgerBold className="w-[60px] h-[60px]" />

    },
]

export default Categories;
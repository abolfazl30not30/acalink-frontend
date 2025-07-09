
import type { ThemeConfig } from 'antd';
import {Roboto_Condensed} from "next/font/google";

const robotoCondensed = Roboto_Condensed({
    subsets: ['latin'],
});

const theme: ThemeConfig = {
    token: {
        fontFamily: robotoCondensed.style.fontFamily,
        colorPrimary: '#0875A4',
    },
    components:{

        Pagination: {
            itemBg:"#F7FAFD"
        },
    },

};

export default theme;
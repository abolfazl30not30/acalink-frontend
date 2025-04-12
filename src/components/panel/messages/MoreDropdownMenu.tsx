import {Dropdown} from "antd";
import {MdOutlineMoreVert} from "react-icons/md";
import type { MenuProps } from 'antd/es/table';
import {AiOutlineDelete} from "react-icons/ai";
import {GoRead} from "react-icons/go";


const MoreDropdownMenu = () => {
    const onMarkAllRead = () =>{

    }
    const onDeleteAll = ()=>{

    }

    const items: MenuProps['items'] = [
        {
            key: 'markAll',
            label: (
                <div className="flex items-center gap-2">
                    <GoRead className="text-brandGray"/>
                    <span>Mark all as read</span>
                </div>
            ),
            onClick: onMarkAllRead
        },
        {
            key: 'deleteAll',
            label: (
                <div className="flex items-center gap-2 ">
                    <AiOutlineDelete className="text-brandGray"/>
                    <span>Delete all</span>
                </div>
            ),
            onClick: onDeleteAll,
        },
    ];

    return (
        <Dropdown menu={{ items }} trigger={['click']}>
            <button className="text-brandGray text-[2rem] hover:bg-gray-100 rounded-full p-1">
                <MdOutlineMoreVert />
            </button>
        </Dropdown>
    );
};
export default MoreDropdownMenu
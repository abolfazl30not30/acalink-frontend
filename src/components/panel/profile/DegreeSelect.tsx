// src/components/DegreeSelect.tsx

import React from 'react';
import { Select, Spin } from 'antd';
import { useGetDegrees } from '@/hooks/university/useGetDegrees';
import type { SelectProps } from 'antd';
import type { Degree } from '@/types/types';

const { Option } = Select;

interface DegreeSelectProps extends SelectProps<string> {}

export const DegreeSelect: React.FC<DegreeSelectProps> = ({...props}) => {
    const { data, isLoading } = useGetDegrees();

    return (
        <Select<string>
            showSearch
            placeholder="Degree"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isLoading}
            optionFilterProp="children"
            {...props}
        >
            {data?.map((deg: Degree) => (
                <Option
                    key={deg.universityDegreeId}
                    value={String(deg.universityDegreeId)}
                >
                    {deg.name}
                </Option>
            ))}
        </Select>
    );
};

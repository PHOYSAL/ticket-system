import React from 'react';
import Container from './Container';

const CountBox = () => {
    return (
        <Container>
            <div className='countbox-container'>
                <div className='w-[720px] h-[250px] bg-linear-to-r from-blue-700 to-purple-500 rounded-md flex justify-center items-center'>
                    <div className='flex flex-col justify-center items-center text-white'>
                        <p className='text-2xl'>In-progress</p>
                        <p className='text-3xl font-semibold'>0</p>
                    </div>
                </div>
                <div className='w-[720px] h-[250px] bg-linear-to-r from-green-500 to-green-400 rounded-md flex justify-center items-center text-white'>
                    <div className='flex flex-col justify-center items-center'>
                        <p className='text-2xl'>Resolved</p>
                        <p className='text-3xl font-semibold'>0</p>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default CountBox;
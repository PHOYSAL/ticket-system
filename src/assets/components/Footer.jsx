import React from 'react';
import Container from './Container';

const Footer = () => {
    return (

        <div className='bg-black text-white mt-10'>
            <Container>
                <div className='flex justify-between gap-5 p-10'>
                    <div className='flex-3'>
                        <h3 className='footer-title'>CS — Ticket System</h3>
                        <p className='text-gray-400 font-medium'>The CS Ticket System helps manage customer support by tracking issues, assigning tasks, and monitoring progress. It ensures quick responses, organized workflow, better communication, and improved service efficiency for both teams and customers.</p>
                    </div>
                    <div className='flex-1 '>
                        <h3 className='footer-title'>Company</h3>
                        <div className='space-y-2 text-gray-400 font-medium'>
                            <p>About Us</p>
                            <p>Our Mission</p>
                            <p>Contact Saled</p>
                        </div>
                    </div>
                    <div className='flex-2 space-y-2'>
                        <h3 className='footer-title'>Services</h3>
                        <div className='space-y-2 text-gray-400 font-medium'>
                            <p><a href="">Products & Services</a></p>
                            <p><a href="">Customer Stories</a></p>
                            <p><a href="">Download Apps</a></p>
                        </div>
                    </div>
                    <div className='flex-2 space-y-2'>
                        <h3 className='footer-title'>Information</h3>
                        <div className='space-y-2 text-gray-400 font-medium'>
                            <p><a href="">Privacy Policy</a></p>
                            <p><a href="">Terms & Conditions</a></p>
                            <p><a href="">Join Us</a></p>
                        </div>
                    </div>
                    <div className='flex-1 space-y-2'>
                        <h3 className='footer-title'>Social Links</h3>
                        <div className='space-y-2 text-gray-400 font-medium'>

                        </div>
                    </div>
                </div>
                <aside className='text-center p-4'>
                    <p>Copyright © {new Date().getFullYear()} - CS — Ticket System. All rights reserved</p>
                </aside>
            </Container>
        </div >
    );
};

export default Footer;
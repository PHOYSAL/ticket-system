import React from 'react';
import Container from './Container';

const Footer = () => {
    return (

        <div className='bg-black text-white mt-10'>
            <Container>
                <div className='flex justify-between gap-10 p-10'>
                    <div>
                        <h3 className='footer-title'>CS — Ticket System</h3>
                        <p>The CS Ticket System helps manage customer support by tracking issues, assigning tasks, and monitoring progress. It ensures quick responses, organized workflow, better communication, and improved service efficiency for both teams and customers.</p>
                    </div>
                    <div>
                        <h3>Company</h3>
                        <a href="">About Us</a>
                        <a href="">Our Mission</a>
                        <a href="">Contact Saled</a>
                    </div>
                    <div>
                        <h3>Services</h3>
                        <a href="">Products & Services</a>
                        <a href="">Customer Stories</a>
                        <a href="">Download Apps</a>
                    </div>
                    <div>
                        <h3>Information</h3>
                        <a href="">Privacy Policy</a>
                        <a href="">Terms & Conditions</a>
                        <a href="">Join Us</a>
                    </div>
                    <div>
                        <h3>Social Links</h3>
                        
                    </div>
                </div>
            </Container>
        </div >

    );
};

export default Footer;
'use client';
import React from 'react'
import { useState } from 'react'
import Button from '../ui/Button';

const NewsLetter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault();
        console.log ('email submitted: ', email);
        setEmail('');
    }


  return (
    <div className='w-[80% ] p-7 bg-gray-200 ' >
        <div className='w-full  ' >
            <h2 className='text-center text-4xl md:text-4xl font-extrabold text-yellow-700 mb-4 '>Stay Ahead of the Style Curve</h2>
            <p className='text-center text-lg  text-stone-500 font-bold leading-relaxed] '>Sign up for our newsletter to get exclusive updates on new arrivals, special offers, and <br /> Nigerian fashion insights.</p>
        </div>

        <div className='flex justify-around mt-7 '>
            <form onSubmit={handleSubmit} className='flex gap-4 ' >
                <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value) } 
                    placeholder='Enter your email'
                    className="px-7 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-7 00 flex-1"
                    required
                />

                <Button type='submit' variant='primary'>
                    Subscribe
                </Button>
                    
            </form>
        </div>
    </div>
  )
}

export default NewsLetter
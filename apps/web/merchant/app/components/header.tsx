'use client';
import { useState } from 'react';
import Image from 'next/image';
import Button from './ui/button';

export default function Header() {

    return (
        <header>
            <Button text='Register Now' variant='primary'/>
        </header>
    );
}
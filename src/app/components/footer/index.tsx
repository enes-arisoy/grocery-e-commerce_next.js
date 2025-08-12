"use client";
import React, { FC, useState, useEffect } from 'react'

const CURRENT_YEAR = new Date().getFullYear();

const Footer:FC = () => {
  return (
    <footer className='bg-green-900 text-white p-5 text-center text-sm'>
      Grocery  Market | &copy; {CURRENT_YEAR} All Right Reserved.
    </footer>
  )
}

export default Footer
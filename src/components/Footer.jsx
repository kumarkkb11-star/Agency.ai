
import React, { useState } from 'react'
import assets from '../assets/assets'
import toast from 'react-hot-toast'

const Footer = ({ theme }) => {
  const [email, setEmail] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("access_key", "bd6fd5f5-77c4-4de0-9667-93a9e2af360f")
    formData.append("email", email)
    formData.append("message", `New Newsletter Subscription ${email}`)
    formData.append("subject", "New Subscription")


    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        body: formData,
      }
    )

    const data = await response.json()

    if (data.success) {
      toast.success("Subscribed successfully!")
      setEmail("")
    } else {
      toast.error("Subscription failed")
      console.log(data)
    }
  }

  return (
    <div className='bg-slate-300 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40'>

      {/* footer top */}
      <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
        <div className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>

          <img
            src={theme === 'dark' ? assets.logo_dark : assets.logo}
            alt=""
            className='w-32 sm:w-40'
          />

          <p>
            From strategy to execution, we craft digital solution that move
            your business forward.
          </p>

          <ul className='flex gap-8'>
            <li><a className='hover:text-primary' href="#">Home</a></li>
            <li><a className='hover:text-primary' href="#service">Services</a></li>
            <li><a className='hover:text-primary' href="#">Our Work</a></li>
            <li><a className='hover:text-primary' href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className='text-gray-600 dark:text-gray-400'>
          <h3 className='font-semibold'>Subscribe</h3>

          <p className='text-sm mt-2 mb-6'>
            The latest news, articles and resources sent to your inbox quickly.
          </p>

          <form onSubmit={onSubmit} className='flex gap-2 text-sm'>

            <input
              type="email"
              placeholder='Enter your email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className='w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-500 dark:border-gray-500'
            />

            <button
              type="submit"
              className='bg-primary text-white rounded px-6'
            >
              Subscribe
            </button>

          </form>
        </div>
      </div>

      <hr className='border border-gray-400 dark:border-gray-600 my-4' />

      <div className='flex justify-evenly gap-y-2 flex-wrap text-gray-600 text-[10px] pb-4'>
        <p>Copyright 2026 © agencyAI - All Right Reserved</p>

        <div className='flex justify-center items-center gap-4'>
            <a href="https://www.facebook.com/"><img src={assets.facebook_icon} alt="" /></a>
            <a href="https://www.instagram.com/"><img src={assets.instagram_icon} alt="" /></a>
            <a href="https://x.com/"><img src={assets.twitter_icon} alt="" /></a>
            <a href="https://in.linkedin.com/"><img src={assets.linkedin_icon} alt="" /></a>
         
        </div>
      </div>

    </div>
  )
}

export default Footer
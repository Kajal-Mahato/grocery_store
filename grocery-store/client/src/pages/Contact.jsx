import React from 'react';

const Contact = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-12'>
      <div className='text-center mb-12'>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>Contact Us</h1>
        <p className='text-gray-500 max-w-2xl mx-auto'>
          Have any questions? We'd love to hear from you. Fill out the form below or use our contact information.
        </p>
      </div>

      <div className='flex flex-col md:flex-row gap-12'>
        {/* Contact Info */}
        <div className='flex-1 flex flex-col gap-8'>
          <div className='bg-gray-50 p-6 rounded-2xl border border-gray-100'>
            <h3 className='text-xl font-bold text-gray-800 mb-2'>Our Store</h3>
            <p className='text-gray-500'>123 GreenCart Street<br />Fresh Valley, GV 12345</p>
          </div>
          <div className='bg-gray-50 p-6 rounded-2xl border border-gray-100'>
            <h3 className='text-xl font-bold text-gray-800 mb-2'>Contact details</h3>
            <p className='text-gray-500'>Phone: +1 (234) 567-8900<br />Email: support@greencart.com</p>
          </div>
          <div className='bg-gray-50 p-6 rounded-2xl border border-gray-100'>
            <h3 className='text-xl font-bold text-gray-800 mb-2'>Business Hours</h3>
            <p className='text-gray-500'>Monday - Friday: 8am - 8pm<br />Saturday - Sunday: 9am - 5pm</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className='flex-1 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm'>
          <h2 className='text-2xl font-bold text-gray-800 mb-6'>Send a Message</h2>
          <form className='flex flex-col gap-4' onSubmit={(e) => { e.preventDefault(); alert("Message Sent Successfully!"); }}>
            <div>
              <label className='block text-gray-700 text-sm font-medium mb-1'>Your Name</label>
              <input type="text" className='w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-primary transition' placeholder='John Doe' required />
            </div>
            <div>
              <label className='block text-gray-700 text-sm font-medium mb-1'>Email Address</label>
              <input type="email" className='w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-primary transition' placeholder='john@example.com' required />
            </div>
            <div>
              <label className='block text-gray-700 text-sm font-medium mb-1'>Message</label>
              <textarea rows="5" className='w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-primary transition resize-none' placeholder='Write your message here...' required></textarea>
            </div>
            <button type="submit" className='bg-primary text-white font-medium px-6 py-2.5 rounded-md hover:bg-primary-dull transition mt-2'>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

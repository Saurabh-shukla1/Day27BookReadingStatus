
import { Button, Form, Input, Modal, Select } from 'antd'
import { Plus, Trash2 } from 'lucide-react'
import 'animate.css'
import { useState } from 'react'
import {useBook} from './Zustand/useBook'
import { nanoid } from 'nanoid'
import moment from 'moment'
const App = () => {
  const [open, setOpen] = useState(false);
  const {books, setBook, statusUpdate, deleteBook} : any = useBook();
  const [form] = Form.useForm();
  const createBook = (values: any) => {
    values.id = nanoid();
    values.date = new Date();
    values.status = 'unread';
    setBook(values);
    handleClose();
  }

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  }
  return (
    <div className="py-16 min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 via-slate-600 to-slate-900">
      <div className="animate__animated animate__fadeIn w-10/12 mx-auto p-8 bg-slate-7600 border h-full border-slate-600 rounded-lg overflow-y-auto">
      <div className='flex justify-between items-center'>
        <h1 className="text-white/40 text-5xl font-bold text-center ">Book Library Management</h1>
        <Button onClick={() => setOpen(true)} size='large' className='!bg-rose-500 hover:!bg-rose-600 active:!scale-80 !duration-300' type='primary' icon={<Plus size={20} />}>Add a new Book</Button>
      </div>
        <div className='grid grid-cols-3 gap-8 mt-6'>
          <div className="bg-slate-900 border border-slate-600 p-8 rounded-lg overflow-hidden">
             <h1 className='text-rose-600 text-4xl font-bold'>Unread Books</h1>
             <p className='text-9xl text-white font-bold animate__animated animate__slideInUp'>
              {
                books.filter((item: any) => item.status === 'unread').length
              }
             </p>
          </div>
          <div className="bg-slate-900 border border-slate-600 p-8 rounded-lg overflow-hidden">
             <h1 className='text-green-500 text-4xl font-bold'>Reading Books</h1>
             <p className='text-9xl text-white font-bold animate__animated animate__slideInUp'>
              {
                books.filter((item: any) => item.status === 'reading').length
              }
             </p>
          </div>
          <div className="bg-slate-900 border border-slate-600 p-8 rounded-lg overflow-hidden">
             <h1 className='text-amber-400 text-4xl font-bold'>Readed Books</h1>
             <p className='text-9xl text-white font-bold animate__animated animate__slideInUp'>
              {
                books.filter((item: any) => item.status === 'read').length
              }
             </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-8 mt-6">
          {
            books.map((book: any, index: number) => (
              <div className="bg-slate-900 border border-slate-600 p-8 rounded-lg" key={index}>
                <img src={book.poster} alt="book" className="w-full h-[170px] object-cover rounded-lg" />
                <h1 className="text-white text-lg font-medium mt-2">{book.name}</h1>
                <label className='text-gray-500'>{moment(book.date).format('DD MMM YYYY, h:mm A')}</label>
                <div className="flex justify-between items-center mt-4">
                  <Select className='w-[100px] bg-slate-600 mt-2' defaultValue={book.status} onChange={(status) => statusUpdate(book.id, status)}>
                    <Select.Option value="unread">Unread</Select.Option>
                    <Select.Option value="reading">Reading</Select.Option>
                    <Select.Option value="read">Read</Select.Option>
                  </Select>
                  <Trash2 onClick={() => deleteBook(book.id)} className='text-rose-500 active:scale-80 duration-300 hover:scale-120' />
                </div>
              </div>
            ))
          }
        </div>
      </div>
      <Modal open={open} onCancel={handleClose} footer={null} title="Add Books to your Library" centered>
        <Form layout='vertical' onFinish={createBook} form={form}>
          <Form.Item name='name' label='Book Name' rules={[{ required: true, message: 'Please enter book name' }]}>
            <Input placeholder='Book Name' size='large' />
          </Form.Item>
          <Form.Item name='poster' label='Book Poster URL' rules={[{type: 'url'}]}>
            <Input placeholder='Book Poster URL' size='large' />
          </Form.Item>

          <Form.Item>
            <Button type='primary' htmlType='submit' danger>Add Book</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default App
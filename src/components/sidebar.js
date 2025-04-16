import React from 'react'
import LogoutButton from './logout'
import { FaAccusoft, FaBacon, FaCalendar, FaCalendarAlt, FaCalendarCheck, FaCalendarPlus, FaCalendarTimes, FaChartArea, FaChartBar, FaChartLine, FaChartPie, FaClipboardCheck, FaClipboardList, FaCloudDownloadAlt, FaCloudMoon, FaDollyFlatbed, FaEnvelopeOpen, FaEnvelopeOpenText, FaFolder, FaFolderPlus, FaGoogleDrive, FaLinkedin, FaLiraSign, FaList, FaListOl, FaListUl, FaPaperPlane, FaPlusCircle, FaRegCalendarCheck, FaRegCalendarPlus, FaSearchPlus, FaUserCircle } from 'react-icons/fa'
import { Redirect } from 'react-router-dom/cjs/react-router-dom.min'
import { BiAbacus, BiArchive, BiLineChart } from 'react-icons/bi'
import { IoIosTimer } from 'react-icons/io'
import './style/items.css'
import moment from 'jalali-moment'
export default function Sidebar() {
  
  const currentDate = new Date();
  const l = currentDate.toISOString().split('T')[0];
  const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
  return (
      <div className='col-md-3 mt-3 ' style={{height:'94vh'}} >
          <div className={`ps-3 pe-3 pt-3  bg-${localStorage.theme} text-success`} style={{border:'solid 1px',borderRadius:"9px", borderColor: '#00ab41',height:"100%" }}>
            <div className=' d-flex justify-content-between align-items-center '>
              
              <img onClick={()=>{window.location="../../../../../../../"}} width={40} height={40} src={require('./images/logo.png')} alt='Logo' />
              {/* <LogoutButton /> */}
              <FaUserCircle style={{"width":"45px",height:"45px",color:"#00ab41"}} onClick={()=>window.location="../../profile"}/>
            </div>
            <div className=' text-center'>
              <h4>سمزدا</h4>
              <p style={{ fontSize: 'small' }}>سامانه مدیریت زمان دانش آموزشی</p>
                <p className='mt-1'   >{ convertedDate }</p> 
              <hr style={{ backgroundColor: '#00ab41' }} />
              <div id='item'  className='d-flex mt-1 text-success'>
                <FaChartPie size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../monthchart"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../.."}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>برنامه امروز</span>
                </button>
              </div> 
              <div id='item'  className='d-flex mt-1 text-success '>
                <FaFolderPlus size={40} color='#00ab41' className='p-2' style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../addactivitylist"}}>
                  <span className='text-success ' style={{ textDecoration: 'none' ,fontSize:'normal' }}> ثبت لیست کار جدید</span>
                </button>
              </div>  
              <div id='item'  className='d-flex mt-1 text-success'>
                <FaFolder size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../activitylist"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../activitylist"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>لیست کار</span>
                </button>
              </div>  
              <div id='item'  className='d-flex mt-1 text-success'>
                <FaRegCalendarPlus size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../addworklist"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../addworklist"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>ثبت برنامه ریزی جدید</span>
                </button>
              </div>  
              <div id='item'  className='d-flex mt-1 text-success'>
                <FaCalendarAlt size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../worklist"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../worklist"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>برنامه ریزی</span>
                </button>
              </div> 
              <div id='item'  className='d-flex mt-1 text-success'>
                <FaChartBar size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../weekchart"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../weekchart"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>گزارش کلی </span>
                </button>
              </div>  
              <div id='item'  className='d-flex mt-1 text-success'>
                <BiLineChart size={40} color='#00ab41' className='p-2' onClick={()=>{window.location="../monthchart"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../monthchart"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>گزارش یک ماه اخیر</span>
                </button>
              </div>  
              <div id='item'  className='d-flex mt-1 text-success'>
                <IoIosTimer size={40} color='#00ab41' className='p-1' onClick={()=>{window.location="../monthchart"}} style={{ cursor: 'pointer' }} />
                <button className='btn btn-hover' onClick={(e)=>{window.location="../monthchart"}}>
                  <span className='text-success' style={{ textDecoration: 'none' }}>پومودورو </span>
                  <span class='bg-success text-light px-2 py-1 ' style={{fontSize:'13px',borderRadius:'9px'}} > در توسعه </span>
                </button>
              </div> 
            </div>
          </div>
        </div>
  )
}

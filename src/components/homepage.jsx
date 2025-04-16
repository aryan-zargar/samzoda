import React, { useEffect, useState } from 'react';
import { FaArrowDown, FaArrowUp, FaDoorOpen, FaList } from 'react-icons/fa';
import LogoutButton from './logout';
import "./style/items.css"
import Addactivitylist from './addactivitylist';
import Sidebar from './sidebar';
import axios from 'axios';
import moment from 'jalali-moment';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts';
import '@fontsource/roboto/400.css';
import { Hidden } from '@mui/material';

const Home = () => {
  var [pieLL2,setPiell2] = useState([])
  var [pieLL,setPieLL] = useState([])
  var [smm , setSMM] = useState(0);
  var [d,setd] = useState([])
  var [data,setdata] = useState([])
  const sizing = {
    legend: { hidden: true }
  }
  useEffect(()=>{
    fetchWorkList();
    getact();
},[])
  function mainpage_activitylist(e,f){
    window.location="../addactivitylist"
  }
  const username = localStorage.getItem('username');
  if (!username) {
    window.location.href = '../auth';
    return null;
  }
  
    async function fetchWorkList(){
      
        const currentDate = new Date();
        const l = currentDate.toISOString().split('T')[0];
        const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
        
        var res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&date=${convertedDate}`)
        var a= res.data
        a.reverse();
        setdata(a)
        var sum = 0;
        a.forEach(element => {
            sum = sum + element.spen
        });
        smm = sum

        var pieLIST = [];
        var id = 0;
        a.forEach(element => {
          if(element.spen != 0){
          var ob = {};
          ob.id = id;
          ob.value = Number(((element.spen * 100)/smm).toFixed(2))
          ob.label= element.title
          // ob.label = "hello"
          pieLIST.push(ob)
          id+=1
        }
        });
        var bb = [];
        for (let index = 0; index < pieLIST.length; index++) {
          const element = pieLIST[index];
          for (let index1 = index+1;  index1 < pieLIST.length; index1++) {
            const element1 = pieLIST[index1];
            if(element.label == element1.label){
              var ss1 = pieLIST[index].value
              var ss2 = pieLIST[index1].value
              pieLIST[index].value = Number(ss1) + Number(ss2)
              bb.push(index1)
            }
          }
        }
        for (let index = 0; index < bb.length; index++) {
          const element = bb[index];
          pieLIST.splice(element,1)
        }
        await setPieLL(pieLIST)

        
        var done = 0;
        var undone = 0;
        a.forEach(element => {
          if(element.done == true){
            done +=1
          }
          else{
            undone +=1
          }
        });
        await setPiell2(
          [
            {id:0,label:"انجام شده",value:done},
            {id:1,label:"انجام نشده",value:undone}
          ]
        )
    }
    const TOTAL = pieLL2.map((item) => item.value).reduce((a, b) => a + b, 0);
    const TOTAL1 = pieLL.map((item) => item.value).reduce((a, b) => a + b, 0);

    const getArcLabel = (params) => {
      console.log(TOTAL)
      const percent = params.value / TOTAL;
      return (percent * 100).toFixed(0)
  };
  const getArcLabel2 = (params) => {
    console.log(TOTAL)
    const percent = params.value / TOTAL1;
    return (percent * 100).toFixed(0)
};
    function handledelete(id){
      
        axios.delete(`http://localhost:8184/work/${id}`)
        window.location="../../"
    }
    async function getact(){
        var res = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`)
        setd(res.data)
    }
    
    async function handlechange(w){
        if (w != ""){
          const currentDate = new Date();
          const l = currentDate.toISOString().split('T')[0];
          const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
            var res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&title=${w}&date=${convertedDate}`)
        }
        else{
          const currentDate = new Date();
          const l = currentDate.toISOString().split('T')[0];
          const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
            var res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&date=${convertedDate}`)
        }
        
        setdata(res.data)
            
    }
    
    
  return (
    <div className='container' id='container' >
      <div className='row ' style={{direction:"rtl"}} >
        <Sidebar/>
        <div id='mainpage' className='col-md-9 border mt-3 border-success' style={{"borderRadius":"9px"}}>
          <div className='d-flex justify-content-center text-success mt-4'>
              <h2>برنامه های امروز</h2>
          </div>
          <div className='d-flex'>
            <div>
              
            <PieChart
            series={[
              {
                data:pieLL,
                arcLabel: getArcLabel2,
              },
            ]}
            width={400}
            height={200}
            {...sizing}
            sx={{
              [`& .${pieArcLabelClasses.root}`]: {
                fill: 'white',
                fontSize: 14,
              },
            }}
            />
            <div className='d-flex justify-content-center me-5'>
              <h5> درصد فعالیت ها</h5>
              </div>
            </div>
            <div>
              
            <PieChart
            series={[
              {
                data:pieLL2,
                arcLabel: getArcLabel,

              },
            ]}
            width={300}
            height={200}
            sx={{
              [`& .${pieArcLabelClasses.root}`]: {
                fill: 'white',
                fontSize: 14,
              },
            }}
            {...sizing}
            />
            <div className='d-flex justify-content-center me-5'>
                <h5>میزان کار های انجام شده</h5>
              </div>
            </div>
          </div>
        <select onChange={(e)=>handlechange(e.target.value)}  name='code' id='code' className={`form-select bg-${localStorage.theme} border border-secondary text-secondary mt-3 mb-4`}>
            <option value={""}>---</option>
            {d.map(e=>{
                return(
                    <option value={e.title}>{e.title}</option>
                )
            })}
        </select>  
        <div className='scroll-container' style={{'height':'250px',overflowY:'scroll'}}>
        <table style={{'overflowY':'scroll','height':'100%'}} className={`  clearfix table table-bordered table-hover table-${localStorage.theme} table-striped mt-1 `}>
        <thead style={{'position':'sticky',top:'-1'}} >
            <tr>
                <th style={{"textAlign":"center"}}>کار</th>
                <th style={{"textAlign":"center"}}>از (ساعت)</th>
                <th style={{"textAlign":"center"}}>تا (ساعت)</th>
                <th style={{"textAlign":"center"}}>اولویت</th>
                <th style={{"textAlign":"center"}}>وضعیت</th>
                <th style={{"textAlign":"center"}}>از (ساعت واقعی)</th>
                <th style={{"textAlign":"center"}}>تا (ساعت واقعی)</th>
                <th style={{"textAlign":"center"}}>زمان(ساعت)</th>
                <th style={{"textAlign":"center"}}>انجام</th>

            </tr>
        </thead>
        <tbody style={{'height':'25px',overflow:'scroll',padding:'20px'}}>
            {data.map((e)=>{
                var es = null
                var sta = null
                if(e.prio == "h"){
                    es = <FaArrowUp/>
                }
                else{
                    es = <FaArrowDown/> 
                }

                if(e.stat == "0"){
                    sta = "انجام نشده"
                }
                else if(e.stat == "1"){
                    sta="انجام شده"
                }
                return(
                    <tr>
                        <td style={{"textAlign":"center"}}>{e.title}</td>
                        <td style={{"textAlign":"center"}}>{e.from}</td>
                        <td style={{"textAlign":"center"}}>{e.to}</td>
                        <td style={{"textAlign":"center"}}>{es}</td>
                        <td style={{"textAlign":"center"}}>{sta}</td>
                        <td style={{"textAlign":"center"}}>{e.frome}</td>
                        <td style={{"textAlign":"center"}}>{e.toe}</td>
                        <td style={{"textAlign":"center"}}>{e.spen}</td>
                        <td style={{"textAlign":"center"}}><button disabled={e.done} onClick={()=>{window.location=`../donework/${e.id}`}} className='btn btn-success ' style={{'height':'28px',fontSize:'13px'}}>✅</button></td>
                    </tr>
                )
            })}
        </tbody>
      </table>
      </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

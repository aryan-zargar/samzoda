import React, { useEffect, useState } from 'react';
import Sidebar from './sidebar';
import axios from 'axios';
import moment from 'jalali-moment';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import { BarChart } from '@mui/x-charts';

export default function WeekChart() {
    var [data, setdata] = useState([]);
    var [nd, setnd] = useState("");
    var [exms, setexms] = useState([])
    var [worklist, setworklist] = useState([])
    var [hoursum, sethoursum] = useState(0)
    var [prece, setprece] = useState(0)
    var [sesum, setsesum] = useState(0)
    var [dataTitles, setDatatitle] = useState([])
    var [dataTitlesValue, setDataTitleValue] = useState([])
    async function randomWait() {
        await new Promise((resolve) => setTimeout(resolve, Math.floor(Math.random() * 100)));

        return;
    }

    useEffect(() => {
        async function fetchData() {
            var response = await axios.get(`http://localhost:8184/work?user=${localStorage.username}`);
            setdata(response.data);
            response = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`)
            setworklist(response.data)
        }

        fetchData();
    }, []);

    useEffect(() => {
        async function doIT() {
            const currentDate = new Date();
            const formattedCurrentDate = currentDate.toISOString().split('T')[0];
            const convertedDate = moment(formattedCurrentDate, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
            var newdate;
            var exm = [];
            for (let index = 0; index < data.length; index++) {
                const element = data[index];
                await randomWait();
                exm.push(element)
            }
            await setexms(exm)
            console.log(exms)
            var sum = 0;
            data.forEach(element => {
                sum = sum + element.spen
            });
            await sethoursum(sum)
            var res = (await axios.get(`http://localhost:8184/work?user=${localStorage.username}`)).data;
            console.log(res)
            var se = 0;
            res.forEach(element => {
                se = se + element.spen
            });
            setsesum(se)
            var resWorkList = (await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`)).data;
            var dataTitleCache = [];
            for (let index = 0; index < resWorkList.length; index++) {
                const element = resWorkList[index];
                dataTitleCache.push(element.title)
            }
            await setDatatitle(dataTitleCache)
            console.log(dataTitleCache)
            var dataNumbers = []
            for (let index = 0; index < dataTitleCache.length; index++) {
                dataNumbers.push(0)
            }
            for (let i = 0; i < res.length; i++) {
                const e = res[i];
                for (let j = 0; j < resWorkList.length; j++) {
                    const f = resWorkList[j];
                    if (e.title == f.title) {
                        dataNumbers[dataTitleCache.indexOf(f.title)] = dataNumbers[dataTitleCache.indexOf(f.title)] + e.spen
                    }
                }
            }
            console.log(dataNumbers)
            await setDataTitleValue(dataNumbers)
        }

        doIT();
    }, [data]);
    async function handlechange(e) {
        var sum = 0;
        var exm = []
        data.forEach(element => {
            if (e.includes(element.title)) {
                sum = sum + element.spen
                exm.push(element)
            }
        });
        sethoursum(sum)
        setexms(exm)
        setprece(((sum * 100) / sesum).toFixed(2))
    }
    return (
        <div className='container'>
            <div className='row ' style={{ direction: "rtl" }}>
                <Sidebar />
                <div id='mainpage' className='col-md-9 border mt-3 border-success' style={{ "borderRadius": "9px" }}>
                    <div className='d-flex justify-content-center mt-5'>
                        <h2 style={{ "color": "#00ab41" }}>گزارش کلی    </h2>
                    </div>

                    <div className='d-flex justify-content-center text-success'>
                        <div className='mt-3 float-end p-2 w-50'>
                            <label className='p-1' style={{ color: "#00ab41", }}>
                                نوع کار
                            </label>
                            <select onChange={(e) => { handlechange(e.target.value) }} name='code' id='code' className={`form-control bg-${localStorage.theme} border border-secondary text-success`}>
                                <option value={""} >-----</option>
                                {worklist.map(e => {
                                    return (
                                        <option value={e.title}>{e.title}</option>
                                    )
                                })}
                            </select>
                        </div>
                    </div>
                    <div className='d-flex justify-content-center'>
                        <div className='mt-3 text-success d-flex p-2'>
                            <p>  جمع ساعات فعالیت   :    </p>
                        </div>
                        <div className='mt-3 text-success d-flex p-2 '>
                            <p>{hoursum}</p>
                        </div>
                    </div>
                    <div className='d-flex justify-content-center'>
                        <div className='mt-3 text-success d-flex p-2'>
                            <p>درصد فعالیت :</p>
                        </div>
                        <div className='mt-3 text-success d-flex p-2 '>
                            <p>{prece}%</p>
                        </div>
                    </div>
                    <div className='d-flex justify-content-center' >
                        {dataTitlesValue.length > 0 ? (
                            <BarChart
                                xAxis={[{ scaleType: 'band', data: dataTitles }]}
                                series={[{ data: dataTitlesValue }]}
                                width={500}
                                height={300}
                            />
                        ) : (
                            <p></p>
                        )}

                    </div>
                    <div className='d-flex justify-content-center'>
                        <div class='scroll-container' style={{ 'maxHeight': '270px' }}>

                            <table className={`table table-bordered table-hover table-${localStorage.theme}  text-success table-striped mt-1`}>
                                <thead className='thead' >
                                    <tr>
                                        <th style={{ "textAlign": "center" }}>تاریخ</th>
                                        <th style={{ "textAlign": "center" }}>کار</th>
                                        <th style={{ "textAlign": "center" }}>از (ساعت)</th>
                                        <th style={{ "textAlign": "center" }}>تا (ساعت)</th>
                                        <th style={{ "textAlign": "center" }}>اولویت</th>
                                        <th style={{ "textAlign": "center" }}>وضعیت</th>
                                        <th style={{ "textAlign": "center" }}>از (ساعت واقعی)</th>
                                        <th style={{ "textAlign": "center" }}>تا (ساعت واقعی)</th>
                                        <th style={{ "textAlign": "center" }}>زمان(ساعت)</th>

                                    </tr>
                                </thead  >
                                <tbody>
                                    {exms.map((e) => {
                                        var es = null
                                        var sta = null
                                        if (e.prio == "h") {
                                            es = <FaArrowUp />
                                        }
                                        else {
                                            es = <FaArrowDown />
                                        }

                                        if (e.stat == "0") {
                                            sta = "انجام نشده"
                                        }
                                        else if (e.stat == "1") {
                                            sta = "انجام شده"
                                        }
                                        return (
                                            <tr>
                                                <td style={{ "textAlign": "center" }}>{e.date}</td>
                                                <td style={{ "textAlign": "center" }}>{e.title}</td>
                                                <td style={{ "textAlign": "center" }}>{e.from}</td>
                                                <td style={{ "textAlign": "center" }}>{e.to}</td>
                                                <td style={{ "textAlign": "center" }}>{es}</td>
                                                <td style={{ "textAlign": "center" }}>{sta}</td>
                                                <td style={{ "textAlign": "center" }}>{e.frome}</td>
                                                <td style={{ "textAlign": "center" }}>{e.toe}</td>
                                                <td style={{ "textAlign": "center" }}>{e.spen}</td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

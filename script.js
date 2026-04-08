cDate=document.querySelector('#cDate')
cTime=document.querySelector('#cTime')
cDay=document.querySelector('#cDay')

cDate.innerHTML=""
cDay.innerHTML=""

setInterval(()=>{
    let hr,mn,sec,status
    let dateobj=new Date()
    hr=dateobj.getHours()
    status=hr<= 12 ? "AM" : "PM"
    mn=dateobj.getMinutes()
    sec=dateobj.getSeconds()
    
    hr= hr % 12

    hr=hr<10 ? `0${hr}` :hr
    mn=mn<10 ? `0${mn}` :mn
    sec=sec<10 ? `0${sec}` :sec

    cTime.innerHTML=`${hr}:${mn}:${sec}  ${status}`

},1000)

let dateobj=new Date()
cDate.innerHTML=dateobj.toLocaleDateString()

const days={
    0:'sunday' , 1:'monday',2:'tuesday',
    3:'wednesday',4:'thursday',5:'friday',6:'saturday'
}
cDay.innerHTML=days[dateobj.getDay()]
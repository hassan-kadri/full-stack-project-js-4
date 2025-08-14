let big_imge= document.querySelector(".big_imge img");
let smail_imge= document.querySelectorAll(".smail_img img");
let layout=document.querySelector(".layout");
let colse_icon=document.getElementById("close_icon");
smail_imge.forEach((item,index)=>{

    item.addEventListener("click",function(){
        let old_img=big_imge.src;
       big_imge.src = item.src;
         item.src=old_img;
           layout.style.display='flex';

    });

    colse_icon.addEventListener("click",function(){
        layout.style.display='none';
    })


});

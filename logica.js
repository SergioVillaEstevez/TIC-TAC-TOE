const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const size= 80
const offset= 20
let turno= "x"
ctx.strokeStyle= "red"
const board= [[0,0,0],[0,0,0],[0,0,0]]

const drawTablero= ()=> {

    for(let raw = 0; raw<3; raw++){
        for(let col=0 ; col< 3; col++){
            
            const x = offset + col * size;
            const y = offset + raw * size;

            ctx.strokeRect(x,y,size,size);

            if(board[raw][col]==="x"){

                    ctx.beginPath()
                    ctx.moveTo(x+10,y+10)
                    ctx.lineTo(x+size-10, y+size-10)

                    ctx.moveTo(x+size-10, y+10);
                    ctx.lineTo(x+10,y+size-10);

                    ctx.stroke();


            }

            else if(board[raw][col]==="0"){
                    const centerX = x+size/2
                    const centerY = y+size/2;
                    const radius = (size/2) - 10

                    ctx.beginPath()
                    ctx.arc(centerX,centerY,radius,0,Math.PI*2)
                    ctx.stroke();
                    
            }






        }
    }


}

canvas.addEventListener("click", (e)=>{

    const canvasPuntero= canvas.getBoundingClientRect()

    const x= e.clientX - canvasPuntero.left;

    const y= e.clientY - canvasPuntero.top;

    const raw = Math.floor((y-20)/80)
    const col= Math.floor((x-20)/80)

    if(board[raw][col]===0){

        board[raw][col]= turno;
        turno = (turno==="x") ? "0" : "x";


    }



})


const gameLoop= ()=>{

drawTablero()
requestAnimationFrame(gameLoop)

}
requestAnimationFrame(gameLoop)






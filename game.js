let board=[]
const size=4
const boardDiv=document.getElementById("board")
const scoreDiv = document.getElementById("score")
let aiTimer = null

const params = {
    empty: +empty.value,
    mono: +mono.value,
    maxTile: +slidermaxTile.value
};

function init(){
    score = 0
    scoreDiv.textContent = "Score: " + score
    board=[]

    for(let y=0;y<size;y++){
        board[y]=[]
        for(let x=0;x<size;x++){
            board[y][x]=0
        }
    }

    addTile()
    addTile()

    draw()
}

function addTile(){

    let empty=[]

    for(let y=0;y<size;y++){
        for(let x=0;x<size;x++){
            if(board[y][x]==0) empty.push([y,x])
        }
    }

    if(empty.length==0) return

    let r=empty[Math.floor(Math.random()*empty.length)]

    board[r[0]][r[1]] = Math.random()<0.9 ? 2 : 4
}

function draw(){

    boardDiv.innerHTML=""

    for(let y=0;y<size;y++){
        for(let x=0;x<size;x++){

            let v=board[y][x]

            let d=document.createElement("div")

            d.className="tile n"+v

            d.textContent = v==0 ? "" : v

            boardDiv.appendChild(d)
        }
    }
    scoreDiv.textContent = "Score: " + score
}

function slide(row){

    row=row.filter(v=>v)

    for(let i=0;i<row.length-1;i++){
        if(row[i]==row[i+1]){
            row[i]*=2
            score += row[i]
            row[i+1]=0
        }
    }

    row=row.filter(v=>v)

    while(row.length<size) row.push(0)

    return row
}

function slideSim(row){ //AI評価用のスコア加算しないslide処理

    row=row.filter(v=>v)

    for(let i=0;i<row.length-1;i++){
        if(row[i]==row[i+1]){
            row[i]*=2
            row[i+1]=0
        }
    }

    row=row.filter(v=>v)

    while(row.length<size) row.push(0)

    return row
}

function moveLeft(){

    let moved=false

    for(let y=0;y<size;y++){

        let old=[...board[y]]

        board[y]=slide(board[y])

        if(old.toString()!=board[y].toString()) moved=true
    }

    if(moved){
        addTile()
        draw()
    }
}

function moveRight(){

    let moved=false

    for(let y=0;y<size;y++){

        let old=[...board[y]]

        let r=[...board[y]].reverse()

        r=slide(r)

        board[y]=r.reverse()

        if(old.toString()!=board[y].toString()) moved=true
    }

    if(moved){
        addTile()
        draw()
    }
}

function moveUp(){

    let moved=false

    for(let x=0;x<size;x++){

        let col=[]

        for(let y=0;y<size;y++) col.push(board[y][x])

        let old=[...col]

        col=slide(col)

        for(let y=0;y<size;y++) board[y][x]=col[y]

        if(old.toString()!=col.toString()) moved=true
    }

    if(moved){
        addTile()
        draw()
    }
}

function moveDown(){

    let moved=false

    for(let x=0;x<size;x++){

        let col=[]

        for(let y=0;y<size;y++) col.push(board[y][x])

        let old=[...col]

        col=col.reverse()

        col=slide(col)

        col=col.reverse()

        for(let y=0;y<size;y++) board[y][x]=col[y]

        if(old.toString()!=col.toString()) moved=true
    }

    if(moved){
        addTile()
        draw()
    }
}

document.addEventListener("keydown",e=>{

    if(e.key=="ArrowLeft") moveLeft()

    if(e.key=="ArrowRight") moveRight()

    if(e.key=="ArrowUp") moveUp()

    if(e.key=="ArrowDown") moveDown()

})

function cloneBoard(b){
    return b.map(r=>[...r])
}

function countEmpty(b){
    let n=0
    for(let y=0;y<size;y++)
        for(let x=0;x<size;x++)
            if(b[y][x]==0) n++
    return n
}

function isGameOver(){

    for(let y=0;y<size;y++){
        for(let x=0;x<size;x++){

            let v=board[y][x]

            if(v==0) return false

            if(x<size-1 && board[y][x+1]==v) return false
            if(y<size-1 && board[y+1][x]==v) return false
        }
    }

    return true
}

function getMaxTile(){

    let m=0

    for(let y=0;y<size;y++){
        for(let x=0;x<size;x++){
            if(board[y][x]>m) m=board[y][x]
        }
    }

    return m
}

function addGameLog(maxTile,score){

    let log=document.getElementById("gameLog")

    let line=document.createElement("div")

    line.textContent="max:"+maxTile+"  score:"+score

    log.prepend(line)
}

function simulate(move){

    let b=cloneBoard(board)
    let before=JSON.stringify(b)
    let score = 0

    if(move=="L"){
        for(let y=0;y<size;y++)
            b[y]=slideSim(b[y])
    }

    if(move=="R"){
        for(let y=0;y<size;y++)
            b[y]=slideSim(b[y].reverse()).reverse()
    }

    if(move=="U"){
        for(let x=0;x<size;x++){
            let c=[]
            for(let y=0;y<size;y++) c.push(b[y][x])
            c=slideSim(c)
            for(let y=0;y<size;y++) b[y][x]=c[y]
        }
    }

    if(move=="D"){
        for(let x=0;x<size;x++){
            let c=[]
            for(let y=0;y<size;y++) c.push(b[y][x])
            c=slideSim(c.reverse()).reverse()
            for(let y=0;y<size;y++) b[y][x]=c[y]
        }
    }

    if(before === JSON.stringify(b)) return -1

    return countEmpty(b)
}

function decideDepth(b){

    let empty = countEmpty(b)

    if(empty >= 8) return 4
    if(empty >= 5) return 5
    if(empty >= 3) return 6
    return 7
}

function aiMove(){

    let bestMove=null
    let bestScore=-Infinity

    for(let m of ["L","R","U","D"]){

        let nb=clone(board)
        let ret = simulateMove(nb,m)
        let depth = decideDepth(nb)
        if(!ret) continue

        let v=expectimax(nb,depth,false)

        if(v>bestScore){
            bestScore=v
            bestMove=m
        }
    }
    if(bestMove==null)
        return

    if(bestMove=="L") moveLeft()
    if(bestMove=="R") moveRight()
    if(bestMove=="U") moveUp()
    if(bestMove=="D") moveDown()

    if(isGameOver()){
        stopAI()
        console.log("GAME OVER")
        let maxTile=getMaxTile()

        addGameLog(maxTile,score)
        init()
        startAI()
    }
}

function clone(b){
    return b.map(r=>[...r])
}

function getEmpty(b){
    let e=[]
    for(let y=0;y<size;y++)
        for(let x=0;x<size;x++)
            if(b[y][x]==0) e.push([y,x])
    return e
}

function maxTile(b){
    let m=0
    for(let y=0;y<size;y++)
        for(let x=0;x<size;x++)
            if(b[y][x]>m) m=b[y][x]
    return m
}

function monotonicity(b){

    let score=0

    for(let y=0;y<size;y++)
        for(let x=0;x<size-1;x++)
            if(b[y][x] >= b[y][x+1]) score++

    for(let x=0;x<size;x++)
        for(let y=0;y<size-1;y++)
            if(b[y][x] >= b[y+1][x]) score++

    return score
}
function bind(id, viewId) {
    const el = document.getElementById(id);
    const view = document.getElementById(viewId);

    el.addEventListener("input", () => {
        view.textContent = el.value;
    });
}


function evaluate(b){

    let empty=getEmpty(b).length

    let score=0

    score += empty*params.empty

    score += monotonicity(b)*params.mono

    let m=maxTile(b)

    if(b[0][0]==m || b[0][3]==m || b[3][0]==m || b[3][3]==m)
        score += params.maxTile

    return score
}

function simulateMove(b,move){

    let changed=false

    if(move=="L"){
        for(let y=0;y<size;y++){
            let r=slideSim([...b[y]])
            if(r.toString()!=b[y].toString()) changed=true
            b[y]=r
        }
    }

    if(move=="R"){
        for(let y=0;y<size;y++){
            let r=slideSim([...b[y]].reverse()).reverse()
            if(r.toString()!=b[y].toString()) changed=true
            b[y]=r
        }
    }

    if(move=="U"){
        for(let x=0;x<size;x++){
            let c=[]
            for(let y=0;y<size;y++) c.push(b[y][x])
            let r=slideSim(c)
            if(r.toString()!=c.toString()) changed=true
            for(let y=0;y<size;y++) b[y][x]=r[y]
        }
    }

    if(move=="D"){
        for(let x=0;x<size;x++){
            let c=[]
            for(let y=0;y<size;y++) c.push(b[y][x])
            let r=slideSim([...c].reverse()).reverse()
            if(r.toString()!=c.toString()) changed=true
            for(let y=0;y<size;y++) b[y][x]=r[y]
        }
    }

    return changed
}

function expectimax(b,depth,player){    //再帰呼び出して、次の手も評価する

    if(depth==0)    //指定の深さまで探索したら、ボードの評価値を返す
        return evaluate(b)

    if(player){     //ゲームアルゴリズムのプレーヤーターンと相手ターンの処理分け
        let moved=false
        let best=-Infinity

        for(let m of ["L","R","U","D"]){

            let nb=clone(b)
            moved = simulateMove(nb,m);
            if(!moved) continue

            let v=expectimax(nb,depth-1,false)

            if(v>best) best=v
        }
        if(!moved)      //動かせる手がなかったら、ボードの評価値を０にする
            return 0

        return best

    }else{

        let empty=getEmpty(b)

        if(empty.length==0)
            return evaluate(b)

        let total=0

        for(let [y,x] of empty){

            let nb=clone(b)
            nb[y][x]=2
            total += 0.9*expectimax(nb,depth-1,true)

            nb=clone(b)
            nb[y][x]=4
            total += 0.1*expectimax(nb,depth-1,true)
        }

        return total/empty.length
    }
}

function startAI(){

    if(aiTimer) clearInterval(aiTimer)

    aiTimer = setInterval(aiMove,150)
}
function stopAI(){
    if(aiTimer){
        clearInterval(aiTimer)
        aiTimer = null
    }
}
function toggleHowto(){

    const body = document.getElementById("howto-body")
    const header = document.querySelector(".howto-header")

    body.classList.toggle("open")

    if(body.classList.contains("open")){
        header.textContent = "▼ ゲームの説明（クリックで閉じる）"
    }else{
        header.textContent = "▶ ゲームの説明（クリックで開く）"
    }
}
//--- main ---
bind("empty", "emptyVal");
bind("mono", "monoVal");
bind("slidermaxTile", "maxTileVal");
init()
startAI()


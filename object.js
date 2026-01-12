let game = {
  startTime: null,
  displayarea: document.getElementById('display-area')
}

function start() {
  game.startTime = Date.now();
  document.body.onkeydown = stop;
  console.log('計測を開始しました ');
  console.log('StartTime: ' + game.startTime);
}

function stop(){
  console.log('計測を停止しました')
  let nowTime = Date.now();
  console.log('StopTime: ' + nowTime)
  let seconds = (nowTime - game.startTime) / 1000;
  if (9.5 <= seconds && seconds <= 10.5) {
    game.displayarea.innerText = seconds + '秒でした！すごい！'
  } else {
    game.displayarea.innerText = seconds + '秒でした！残念'
  }
}

if (confirm('OKを押したのち10秒が経過したと感じたらキーを入力してください')){
  start();
}

let catObj = {
  name: [`茶マル`, `chamalu`],
  age: 11,
  feature: `毛並みが茶色くて、丸っこい猫です。`,
  interests: [`食事`, `昼寝`, `夜の散歩`],

  bio: function () {
    console.log(`${catObj.name[0]} は ${catObj.age} 歳の ${catObj.feature}`);
  },

  greeting: function() {
    console.log(`にゃおーにゃおにゃお！${catObj.interests[0]}と${catObj.interests[1]}が大好きな${catObj.name[0]}だよ！`);
  }

}
catObj.bio();
catObj.greeting();
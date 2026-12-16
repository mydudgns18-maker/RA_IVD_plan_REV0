// Browser-independent smoke tests for the calculator and market state.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const page=fs.readFileSync(__dirname+'/dist/index.html','utf8')
const code=page.split('<script>')[1].split('</script>')[0]
const fields={}
const document={querySelectorAll:()=>[],getElementById:id=>fields[id]??={
 value:id.startsWith('start')?'2026-01-31':id.startsWith('fx')?'1400':'0',
 checked:false,checkValidity:()=>true,setAttribute(){},showModal(){}
}}
vm.runInNewContext(code+`
assert.equal(order.map(i=>names[i]).join('/'),'미국/유럽/한국/WHO')
let checked=0
for(const i of order){
 activate(i)
 for(let n=0;n<data[i].length;n++){
  field(i,'sel').value=String(n)
  render()
  if(i===2&&!n){assert($('csv').disabled);continue}
  checked++
  assert(!$('result').hidden)
  assert(csv[1][1]===names[i])
  for(let k of [7,8,9,10,11])assert(csv[k][1]<=csv[k][2])
  assert(csv.find(r=>r[0]==='예상 합계(원)')[1]<=csv.find(r=>r[0]==='예상 합계(원)')[2])
 }
 sources()
}
activate(0)
$('sel0').value='2'
render()
assert.equal(date(1),'2026-02-28')
assert.equal(csv[11][1],28653)
$('sbd').checked=true
$('reg').checked=true
$('extra10').value='50'
render()
assert.equal(csv.find(r=>r[0]==='예상 합계(원)')[2],(7163+13785)*1400+500000)
activate(1)
$('sel1').value='3'
$('fx1').value='1550'
render()
assert.equal(csv.find(r=>r[0]==='예상 합계(원)')[1],32591*1550)
activate(3)
$('sel3').value='0'
render()
assert.equal(csv[11][1],85000)
activate(2)
$('sel2').value='1'
render()
assert.equal(csv[11][1],18700)
activate(0)
assert.equal(csv[11][1],7163+13785)
$('prep00').value='3'
render()
assert($('csv').disabled)
console.log('PASS',checked,'routes, 4 markets, fees, dates, state and validation')
`,{document,assert,console})


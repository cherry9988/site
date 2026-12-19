const $ = selector => document.querySelector(selector)
const themes = ['经典蓝','清新绿','极简黑']
const fields = ['姓名','求职意向','联系方式','个人简介','工作经历','项目经历','教育背景','专业技能']
const sample = ['林知远','产品经理','上海   |   138 0000 0000   |   lin@example.com',
'拥有 5 年互联网产品经验，擅长用户研究、产品规划与数据分析。关注用户体验，具备从 0 到 1 的产品落地能力。',
'云途科技有限公司     ·     高级产品经理      2023.06 — 至今\n负责协作平台核心功能规划，梳理团队协同场景，推动产品迭代上线，用户次月留存率提升 18%。\n星河网络有限公司     ·     产品经理             2020.07 — 2023.05\n主导移动端首页改版，优化用户注册及引导流程，提升新用户激活率。',
'智能工作台     ·     项目负责人                 2024.03 — 2024.09\n通过深度访谈与行为数据分析，设计个性化工作台，整合任务、通知与日程模块，缩短用户操作路径。',
'浙江大学       ·       信息管理与信息系统       2016.09 — 2020.06',
'产品设计    Figma、Axure、Sketch\n数据分析    SQL、Excel、Tableau']
const second = ['陈雨桐','视觉设计师','杭州   |   139 0000 0000   |   yu@example.com',
'专注品牌形象与数字化视觉设计，善于运用色彩与字体传递品牌理念。具备独立完成项目的能力。',
'山野设计工作室      ·      视觉设计师             2022.08 — 至今\n负责品牌视觉系统设计，参与视觉规范制定与落地。\n与市场团队协作，完成线上活动的创意策划与设计。',
'自然生活品牌升级                                   2023.03 — 2023.07\n完成品牌标识、包装及延展物料的设计，建立统一的品牌视觉语言。\n城市文化节视觉策划                                2022.10 — 2022.12\n负责主视觉及周边衍生品设计，提升活动辨识度。',
'中国美术学院     ·     视觉传达设计              2018.09 — 2022.06',
'Illustrator、Photoshop、After Effects、Figma']
function render(root, values, theme, example=false) {
  root.className = 'sheet theme'+theme
  root.replaceChildren()
  function add(tag, text) {
    const el = document.createElement(tag)
    el.textContent = text
    root.append(el)
    return el
  }
  if(example && !theme) add('img','').src='avatar.svg'
  for (let i=0;i<3;i++) if(values[i]) add(['h3','strong','address'][i],values[i])
  fields.slice(3).forEach((title,i)=>{
    const content=values[i+3].trim()
    if(!content) return
    add('h4',title)
    content.split('\n').forEach(line=>add(example && /—/.test(line)?'b':'p',line))
  })
}
render($('#front div'),sample,0,true)
render($('#back div'),second,1,true)
const modal=$('dialog'), select=$('select'), statusText=$('#status')
let draft={theme:0, values:fields.map(()=> '')}
try {
  const saved=JSON.parse(localStorage.getItem('resume-v1'))
  if(saved && themes[saved.theme] && Array.isArray(saved.values) && saved.values.length===fields.length && saved.values.every(v=>typeof v==='string')) draft=saved
} catch {}
function update(){
  draft.theme=select.selectedIndex
  render($('#paper'),draft.values,draft.theme)
  try {
    localStorage.setItem('resume-v1',JSON.stringify(draft))
    statusText.textContent='已保存到本机'
  } catch {statusText.textContent='无法保存，请及时导出'}
}
function edit(theme=draft.theme){
  select.selectedIndex=theme
  update()
  modal.showModal()
  $(".workspace").scrollTop=0
  $('form').scrollTop=0
  $('.preview').scrollTop=0
}
themes.forEach((name,i)=>{
  select.add(new Option(name))
  const card=document.createElement('button')
  card.innerHTML='<div><div></div></div>'+name+'　→'
  card.setAttribute('aria-label','使用'+name+'模板')
  render(card.firstChild.firstChild,i===1?second:sample,i,true)
  card.onclick=()=>edit(i)
  $('#gallery').append(card)
})
fields.forEach((title,i)=>{
  const label=document.createElement('label')
  label.textContent=title
  const input=document.createElement(i<3?'input':'textarea')
  input.placeholder=sample[i]
  input.value=draft.values[i]
  input.oninput=()=>{draft.values[i]=input.value; update()}
  label.append(input)
  $('form').append(label)
})
select.onchange=update
$('#mine').onclick=$('#start').onclick=()=>edit()
$('#close').onclick=()=>modal.close()
$('#print').onclick=()=>{
  if(!draft.values.some(s=>s.trim())) return $('input').focus()
  window.print()
}
const links=document.querySelectorAll('nav a')
function highlight(){
  const active=window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?2:$('#templates').getBoundingClientRect().top<150?1:0
  links.forEach((link,i)=>link.classList.toggle('active',i===active))
}
window.addEventListener('scroll',highlight)
highlight()

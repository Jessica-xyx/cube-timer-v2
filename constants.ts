
import { Constellation, Library } from './types';

export const FACE_NAMES: Record<string, string> = {
  front: '破晓',
  back: '织梦',
  right: '湖光',
  left: '落霞',
  top: '密林',
  bottom: '深空'
};

export const INITIAL_LIBRARIES: Library[] = [
  {
    id: 'work',
    name: '工作',
    actions: ['整理今天的工作文档', '处理三封紧急邮件', '深度思考下周计划', '修复一个Bug', '整理办公桌面']
  },
  {
    id: 'english',
    name: '英语',
    actions: ['背诵10个新单词', '阅读一篇英文新闻', '听15分钟英文播客', '写一段英文日记', '看一段Ted演讲']
  },
  {
    id: 'fun',
    name: '娱乐',
    actions: ['听一首好听的歌', '喝杯咖啡休息一下', '伸个懒腰', '闭目养神5分钟', '给绿植浇水']
  }
];

export const CONSTELLATIONS: Constellation[] = [
  { 
    name: "小熊座 (Little Dipper)", 
    stars: [{x:0.5,y:0.12}, {x:0.48,y:0.15}, {x:0.47,y:0.18}, {x:0.5,y:0.2}, {x:0.53,y:0.19}, {x:0.54,y:0.16}], 
    links: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,3]], 
    desc: "包含北极星，是夜空中最可靠的指南。无论如何，请保持你内心的航向。" 
  },
  { 
    name: "北斗七星 (Big Dipper)", 
    stars: [{x:0.75,y:0.25}, {x:0.73,y:0.32}, {x:0.65,y:0.35}, {x:0.62,y:0.28}, {x:0.52,y:0.28}, {x:0.45,y:0.32}, {x:0.38,y:0.35}], 
    links: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]], 
    desc: "大熊座最亮的七颗星。斗转星移间，见证着你每一刻的专注。" 
  },
  { 
    name: "天琴座 (Lyra)", 
    stars: [{x:0.45,y:0.45}, {x:0.47,y:0.48}, {x:0.46,y:0.52}, {x:0.43,y:0.51}, {x:0.42,y:0.47}], 
    links: [[0,1],[1,2],[2,3],[3,4],[4,1]], 
    desc: "包含明亮的织女星。专注如同琴弦，唯有紧致与松弛得当，方能演奏华章。" 
  }
];


import { Question, ResultThresholds } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    q: "请问这张照片是在哪个电影院拍的？",
    options: ["Mid Valley", "Sunway Velocity", "Pavilion"],
    correct: 0,
    image: "/asset/1.jpg"
  },
  {
    id: 2,
    q: "请问我们第一次亲亲是几月几号😚？",
    options: ["12月25号", "9月5号", "9月30号"],
    correct: 2
  },
  {
    id: 3,
    q: "我们一起吃得最香的食物是什么🤤？",
    options: ["半生熟蛋", "麻辣烫", "猪肠粉"],
    correct: 1
  },
  {
    id: 4,
    q: "这一天回去的时候你有没有哭包😭？",
    options: ["有", "没有"],
    correct: 0,
    image: "/asset/2.jpg"
  },
  {
    id: 5,
    q: "💝你对我的爱总共多少分💕？",
    options: ["100分", "1000分", "10000分"],
    correct: 2
  }
];

export const RESULTS: ResultThresholds[] = [
  {
    score: 5,
    title: "100%满分宝贝!",
    description: "💖情人节快乐宝贝, 18号我来见你啦😘",
    image: "/asset/miffy_flower.png"
  },
  {
    score: 4,
    title: "80分, 再尝试一次哦!",
    description: "18号要大大力打屁股了🥵",
    image: "/asset/miffy_angry.jpg"
  },
  {
    score: 3,
    title: "60分, 够力咯!",
    description: "18号要大大力打屁股了🥵",
    image: "/asset/miffy_angry.jpg"
  },
  {
    score: 2,
    title: "40分, 够力咯!",
    description: "18号要大大力打屁股了🥵",
    image: "/asset/miffy_angry.jpg"
  },
  {
    score: 1,
    title: "20分, 你厉害!",
    description: "18号要大大力打屁股了🥵",
    image: "/asset/miffy_angry.jpg"
  },
  {
    score: 0,
    title: "0分, 你完蛋了!",
    description: "我看你的屁屁是不想要了🤬",
    image: "/asset/miffy_cry.png"
  }
];

export const THEME = {
  primary: '#FFB7C5',
  background: '#FFF5F7',
  text: '#4A4A4A',
  miffyOrange: '#E65A1E',
  miffyBlue: '#004B9B',
  secondary: '#FFD1DC'
};

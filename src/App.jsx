import { useState } from 'react'
import IconStar from './assets/images/icon-star.svg';  
import iconPlus from './assets/images/icon-plus.svg';
import iconMinus from './assets/images/icon-minus.svg';

import './App.css'
import Faq from './Components/Faq';
function App() {
  

  const corefaqs = [
    {
      title: "What is Frontend Mentor, and how will it help me?",
      description: `Frontend Mentor offers realistic coding challenges to help
            developers improve their frontend coding skills with projects in
            HTML, CSS, and JavaScript. It's suitable for all levels and ideal
            for portfolio building.`,
      
    },
    {
      title: "Is Frontend Mentor free?",
      description: `Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects
      suitable for all skill levels.`,
      
    },
    {
      title: `Can I use Frontend Mentor projects in my portfolio?`,
      description: `Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to
      potential employers!`,
      
    },
    {
      title: `How can I get help if I'm stuck on a Frontend Mentor challenge?`,
      description: `The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and
      seek support from other community members.`,
     
    },
  ];

  return (
    <>
      <main>
        <section className="title">
          <img src={IconStar} alt="" />
          <h1>FAQs</h1>
        </section>
        <section className="questions">
          {corefaqs.map((elements, index) => {
            return (<Faq key={index} title={elements.title} description={elements.description}/>)
          })}
        </section>
      </main>
    </>
  );
}

export default App

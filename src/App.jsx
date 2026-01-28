import React, { Component } from 'react'; 
import CourseCard from './CourseCard';
import './App.css';

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      courses: [
        { name: "Data Structure and Algorithms", duration: "40hrs", price: "RS-100", img: "/1.jpg" },
        { name: "Java Programming", duration: "30hrs", price: "RS-80", img: "/2.jpeg" },
        { name: "React JS", duration: "40hrs", price: "RS-120", img: "/3.png" },
        { name: "Machine Learning", duration: "35hrs", price: "RS-200", img: "/4.jpg" },
      ]
    };
  }

  render() {
   
    const { courses } = this.state;

    return (
      <div className='app'>
        <div className='header'>Course Catalog - 2500031830 - K.Glory</div>
        
        <div className='Section'>
          {courses.map((course, index) => (
            
            <CourseCard key={index} data={course} />
          ))}
        </div>

        <div className='footer'>
          © Copyright @ 2026. All rights reserved. - K.Glory
        </div>
      </div>
    );
  }
}
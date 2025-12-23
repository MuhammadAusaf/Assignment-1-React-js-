import { createRoot } from "react-dom/client";
import React from "react";
import './index.css'

let div1 = document.getElementById("root");

let div2 = document.getElementById("list");

let div3 = document.getElementById("table");


createRoot(div1).render(
  <div>
    <h1>Hello React</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est placeat, consectetur amet odit sit,<br /> voluptas et ex odio, sapiente optio maxime veniam ratione distinctio! Rem nulla praesentium eius expedita quo! </p>
    <img src="https://cdn.pixabay.com/photo/2016/11/21/06/53/beautiful-natural-image-1844362_640.jpg" alt="" />
  </div>
);




createRoot(div2).render(
  <div>
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
      <li>React</li>
    </ul>
  </div>
);




createRoot(div3).render(
  <div>
    <table border="2">
        <tr>
            <td></td>
            <td></td>
            <td colspan="3"><center>Morning</center></td>
            <td>Lunch</td>
            <td colspan="4"><center>Afternoon</center></td>
            <td colspan="3"><center>Evening</center></td>
        </tr>
        <tr>
            <td></td>
            <td></td>
            <td>9-10 am</td>
            <td>10-11 am</td>
            <td>11-12 am</td>
            <td>1-2 pm</td>
            <td>2-3 pm</td>
            <td>3-4 pm</td>
            <td>4-5 pm</td>
            <td>5-6 pm</td>
            <td>6-7 pm</td>
            <td>7-8 pm</td>
            <td>8-9 pm</td>
        </tr>
         <tr>
            <td rowspan="2"><center>Work</center></td>
            <td><center>Monday</center></td>
            <td colspan="3"><center>Development Meeting</center></td>
            <td></td>
            <td colspan="3"><center>Client Meeting</center></td>
            <td><center>Commute</center></td>
            <td colspan="3"><center>Free</center></td>
        </tr>
         <tr>
            <td><center>Tuesday</center></td>
            <td colspan="3"><center>in Office</center></td>
            <td></td>
            <td colspan="7"><center>in Office</center></td>
        </tr>
         <tr>
            <td rowspan="2"><center>Lecture</center></td>
            <td>Wednesday</td>
            <td colspan="3"><center>CSC205</center></td>
            <td></td>
            <td colspan="7"><center>Preparation</center></td>
        </tr>
         <tr>
            <td><center>Thursday</center></td>
            <td colspan="3"><center>MAM200</center></td>
            <td></td>
            <td colspan="3"><center>Tutorials <pre></pre> for <pre></pre>MAM200</center></td>
            <td colspan="4"><center>Free</center></td>
        </tr>
         <tr>
            <td>Research</td>
            <td><center>Friday</center></td>
            <td colspan="3"><center>Research</center></td>
            <td></td>
            <td colspan="7"><center>Research</center></td>
        </tr>
    </table>
  </div>
);



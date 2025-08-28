import React from "react";
import './Executives.css';

const executivesData = [
  {
    year: "2017/2018",
    advisor: "Ms. Sandra Khan",
    president: "Mr. Kwesi Elliot",
    vicePresident: "Mr. Teekae Jordan",
    secretary: "Mr. Shemar Austin",
    treasurer: "?",
    eventsCoordinator: "?",
    pro: "-",
    pastPresident: "-",
  },
  {
    year: "2018/2019",
    advisor: "Ms. Sandra Khan",
    president: "Mr. Cloyd London",
    vicePresident: "Mr. Teekae Jordan",
    secretary: "Mr. Shemar Austin",
    treasurer: "Mr. Cleadon Brummel",
    eventsCoordinator: "Mr. Jason Jacobs",
    pro: "-",
    pastPresident: "-",
  },
  {
    year: "2019/2020",
    advisor: "Ms. Sandra Khan",
    president: "Mr. Jason Jacobs",
    vicePresident: "Mr. Wayne Forde",
    secretary: "Ms. Krystal Pereira",
    treasurer: "Mr. Sharukh Khan",
    eventsCoordinator: "Mr. Teekae Jordan",
    pro: "-",
    pastPresident: "-",
  },
  {
    year: "2020/2021",
    advisor: "Ms. Sandra Khan",
    president: "Mr. Jason Jacobs",
    vicePresident: "Mr. Wayne Forde",
    secretary: "Ms. Krystal Pereira",
    treasurer: "Mr. Shahrukh Khan",
    eventsCoordinator: "Mr. Teekae Jordan",
    pro: "-",
    pastPresident: "-",
  },
  {
    year: "2021/2022",
    advisor: "Ms. Sandra Khan",
    president: "Ms. Waynetta Naughton",
    vicePresident: "Ms. Marissa Lowe",
    secretary: "Mr. Marion Glasgow",
    treasurer: "Mr. Wilton Lawrence",
    eventsCoordinator: "Ms. Felicia Gouveia",
    pro: "-",
    pastPresident: "-",
  },
  {
    year: "2022/2023",
    advisor: "Ms. Sandra Khan",
    president: "Ms. Waynetta Naughton",
    vicePresident: "Mr. Kieron Abrigo",
    secretary: "Ms. Rokaylia Thomas",
    treasurer: "Ms. Shawnna Fredricks",
    eventsCoordinator: "Mr. Ngozi Thomas",
    pro: "Mr. Marion Glasgow",
    pastPresident: "Mr. Jason Jacobs",
  },
];

export default function Executives() {
  return (
    <div className="executives-container">
      <h2>Executive Boards & Activities</h2>

      <div className="executives-grid">
        {/* Left Column - Local Activities */}
        <div className="activities-column">
          <h3>Local Activities</h3>
          <div className="images-row">
            <img src="/images/careerday1.jpg" alt="Local Activity 1" />
            <img src="/images/careerday2.jpg" alt="Local Activity 2" />
          </div>
          <p>
            The 2018/2019 executive body participated in impactful local
            activities like cybersecurity awareness sessions, UG student
            workshops, and collaborations with local tech organizations.
          </p>
        </div>

        
        <div className="table-column">
          <h3>Executive Board Members</h3>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Advisor</th>
                <th>President</th>
                <th>Vice President</th>
                <th>Secretary</th>
                <th>Treasurer</th>
                <th>Events Coordinator</th>
                <th>PRO</th>
                <th>Past President</th>
              </tr>
            </thead>
            <tbody>
              {executivesData.map((exec, idx) => (
                <tr key={idx}>
                  <td>{exec.year}</td>
                  <td>{exec.advisor}</td>
                  <td className="president-cell">{exec.president}</td>
                  <td className="vp-cell">{exec.vicePresident}</td>
                  <td>{exec.secretary}</td>
                  <td>{exec.treasurer}</td>
                  <td>{exec.eventsCoordinator}</td>
                  <td>{exec.pro}</td>
                  <td>{exec.pastPresident}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Column - International Activities */}
        <div className="activities-column">
          <h3>International Activities</h3>
          <div className="images-row">
            <img src="/images/diplohack2.jpg" alt="International Activity 1" />
            <img src="/images/diplohack3.jpg" alt="International Activity 2" />
          </div>
          <p>
            Members of the executive body represented UG and Guyana at
            international conferences, webinars, and hackathons on the global
            cybersecurity stage.
          </p>
        </div>
      </div>
    </div>
  );
}

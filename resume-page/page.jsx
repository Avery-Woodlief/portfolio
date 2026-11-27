import "./resume_styles.css";

export default function Resume() {
    return (
        <div className="resume-page">
        
            <div id="resume">
                <div id="contact_box">
                    <p style={{ textAlign: "center" }} id="desktop_contact_box">
                    Houston, TX<br />
                    (979) 344-9315 |
                    <a href="mailto:averywoodlief@gmail.com">averywoodlief@gmail.com</a>
                    </p>

                </div>
                <div id="inner_resume">
                    <hr id="start" />
                    <h2 className="section">Objective</h2>
                    <hr className="divider_outset" />
        
                    <ul id="objective">
        
                            <li>
                            Highly analytical Mathematics Aggie with concentrated study in algebra and cryptography, <br />complemented by strong programming experience in computer programming.
                            I absolutely love coding and learning how to create/engineer software.
                            I am also interested in putting my mathematics skills/education up to a challenge.
                            I am fond of coding anything in any language, but I particularly enjoy coding tools and video games.
                            </li>
                        </ul>
                    <hr className="divider_inset" />
                    <h2 className="section">Education</h2>
                    <ul id="education">
                            <li>
                                <strong>Texas A&amp;M University</strong> — College Station, TX<br />
                                Bachelor of Science in Mathematics<br />
                                Graduation: May 2026<br />
                                GPA: 3.59/4.0
                            </li>
                        </ul>
                    <hr className="divider_outset" />
                    <h2 className="section">Honors &amp; Achievements</h2>
                    <ul>
                        <li>Eagle Scout, Boy Scouts of America</li>
                        <li>Selected Participant, Mathematics Intensive Workshop, Louisiana State University</li>
                        <li>Cum Laude, Texas A&amp;M University</li>
                        <li>Pi Mu Epsilon</li>
                    </ul>
                    <hr className="divider_inset" />
                    <h2 className="section">Experience</h2>
                    <ul id="experience">
                        <li>
                            <p>
                            <strong>PEG, Ltd. and the Alumni Attitude Study — Analyst</strong><br />
                            June 2018 – March 2019
                            </p>
                        </li>
                    </ul>
                    <ul>
                        <li>Assisted with data collection and analysis for alumni engagement research.</li>
                    </ul>
                    <hr className="divider_outset" />
                    <h2 className="section">Workshops</h2>
                    <ul id="workshops">
                        <li>
                            <p>
                                <strong>Mathematics Intensive Workshop, Louisiana State University</strong>
                            </p>
                            <p>
                                Participated in a selective, two-week program focused on representation theory.
                                Presented proofs and concepts to peers and faculty periodically.
                            </p>
                        </li>
                    </ul>
                        <hr className="divider_inset" />
                        <h2 className="section">Skills</h2>
                        <ul>
                            <li>Programming: Python, R, C++, C, Java, Bash, SQL</li>
                            <li>Good at learning new languages on the fly</li>
                            <li>Fullstack development</li>
                            <li>Mathematics. In particular, abstract algebra and cryptography</li>
                            <li>Research &amp; Academic Writing</li>
                            <li>Team Collaboration</li>
                            <li>Communication</li>
                        </ul>
                        <hr className="divider_outset" />
                        <h2 className="section">Leadership &amp; Activities</h2>
                        <ul>
                            <li>SPL, PL, Order of the Arrow in BSA</li>
                            <li>Community service (from being a Boy Scout, almost every weekend for several years)</li>
                        </ul>
                    <hr id="end" />
                </div>
                </div>
        </div>
    );
}

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Robot3D } from './components/Robot3D';
import { ChatInterface } from './components/ChatInterface';
import { Section, TeamMember, Sponsor } from './types';

const TeamData: TeamMember[] = [
  { id: '1', name: 'SARAH J.', role: 'CAPTAIN', bio: 'AUTO PATHING SPEC', imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80' },
  { id: '2', name: 'MIKE T.', role: 'BUILD LEAD', bio: 'CHASSIS ARCHITECT', imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80' },
  { id: '3', name: 'ALEX R.', role: 'DRIVER', bio: 'TELEOP CONTROL', imageUrl: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80' },
  { id: '4', name: 'EMILY W.', role: 'STRATEGY', bio: 'GAME THEORY', imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80' },
];

const Marquee: React.FC<{ text: string; reverse?: boolean }> = ({ text, reverse }) => (
  <div className="relative flex overflow-x-hidden border-y border-white/20 bg-black py-4">
    <div className={`animate-${reverse ? 'marquee-reverse' : 'marquee'} whitespace-nowrap flex gap-8`}>
      <span className="text-4xl md:text-6xl font-display text-transparent text-outline-brand uppercase mx-4">{text}</span>
      <span className="text-4xl md:text-6xl font-display text-transparent text-outline-brand uppercase mx-4">{text}</span>
      <span className="text-4xl md:text-6xl font-display text-transparent text-outline-brand uppercase mx-4">{text}</span>
      <span className="text-4xl md:text-6xl font-display text-transparent text-outline-brand uppercase mx-4">{text}</span>
    </div>
  </div>
);

function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.HOME);

  const renderContent = () => {
    switch (activeSection) {
      case Section.HOME:
        return (
          <div className="h-screen w-full relative pt-20 overflow-hidden flex flex-col bg-black">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-2/3 h-full opacity-5 font-display text-[400px] leading-none text-white overflow-hidden pointer-events-none z-0">
                PANDA
            </div>
            
            {/* Adjusted Grid: Explicit column sizes to force robot to the right */}
            <div className="flex-1 flex flex-col lg:flex-row gap-0 px-6 relative z-10 h-[calc(100vh-140px)]">
                {/* Left Column: Typography */}
                <div className="w-full lg:w-[40%] flex flex-col justify-center space-y-4 pt-10 lg:pt-0 pl-4 lg:pl-12">
                    <div className="inline-block border border-white text-white px-2 py-1 font-mono text-xs w-max mb-4 bg-white/10">
                        SEASON 2025 // INTO THE DEEP
                    </div>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-display text-white leading-[0.85] uppercase tracking-tighter">
                        UNLEASH <br/>
                        <span className="text-transparent text-outline-brand">THE PANDA</span>
                    </h1>
                    <p className="font-sans text-gray-400 max-w-md mt-6 text-lg border-l-2 border-white pl-4">
                        FTC Team #12345. Black & White precision. Engineering excellence from Silicon Valley.
                    </p>
                    <div className="flex gap-4 mt-8">
                         <button onClick={() => setActiveSection(Section.ROBOT)} className="bg-white text-black font-display text-xl px-8 py-3 hover:bg-gray-200 transition-colors uppercase tracking-wider">
                            View Panda
                         </button>
                         <button onClick={() => setActiveSection(Section.CONTACT)} className="border border-white text-white font-display text-xl px-8 py-3 hover:bg-white hover:text-black transition-colors uppercase tracking-wider">
                            Join Squad
                         </button>
                    </div>
                </div>

                {/* Right Column: 3D Viewer - Pushed to right side */}
                <div className="w-full lg:w-[60%] h-[50vh] lg:h-full relative mt-8 lg:mt-0">
                     <Robot3D />
                </div>
            </div>
            
            {/* Bottom Marquee */}
            <div className="absolute bottom-0 w-full z-20 bg-white text-black">
                <div className="animate-marquee whitespace-nowrap py-2 font-mono font-bold text-sm">
                    /// LATEST STATUS: PANDA PROTOCOLS ENGAGED /// REGIONAL FINALS QUALIFIED /// ROBOT V4.2 OPERATIONAL /// 
                    /// LATEST STATUS: PANDA PROTOCOLS ENGAGED /// REGIONAL FINALS QUALIFIED /// ROBOT V4.2 OPERATIONAL /// 
                </div>
            </div>
          </div>
        );

      case Section.ABOUT:
        return (
          <div className="min-h-screen pt-24 px-6 md:px-12 pb-12 bg-black">
            <h2 className="text-8xl md:text-[10rem] font-display text-transparent text-outline mb-12 opacity-30">VISION</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-800">
                {/* Bento Grid Item 1 */}
                <div className="p-8 border-r border-b border-gray-800 hover:bg-white hover:text-black transition-colors group">
                    <h3 className="font-display text-4xl mb-4">01. BLACK</h3>
                    <p className="font-sans text-sm opacity-70 group-hover:opacity-100">
                        Stealth operations. CNC-machined aluminum chassis painted matte black for zero glare on the field.
                    </p>
                </div>
                {/* Bento Grid Item 2 */}
                <div className="p-8 border-r border-b border-gray-800 hover:bg-white hover:text-black transition-colors group">
                    <h3 className="font-display text-4xl mb-4">02. WHITE</h3>
                    <p className="font-sans text-sm opacity-70 group-hover:opacity-100">
                         Pure precision. 3D printed custom components in white PETG for contrast and visibility.
                    </p>
                </div>
                {/* Bento Grid Item 3 */}
                <div className="p-8 border-b border-gray-800 hover:bg-white hover:text-black transition-colors group">
                    <h3 className="font-display text-4xl mb-4">03. BAMBOO</h3>
                    <p className="font-sans text-sm opacity-70 group-hover:opacity-100">
                        Strong & Flexible. Our design philosophy prioritizes resilience under pressure.
                    </p>
                </div>
                
                {/* Large Stat Box */}
                <div className="md:col-span-2 p-12 border-r border-gray-800 flex flex-col justify-center items-center bg-white text-black">
                    <span className="font-display text-9xl">#1</span>
                    <span className="font-mono text-xl tracking-[0.5em] uppercase">Mascot Energy</span>
                </div>
                 <div className="p-8 flex flex-col justify-center border-gray-800 bg-ftc-panel relative overflow-hidden">
                     <i className="fas fa-paw text-9xl absolute -right-6 -bottom-6 text-gray-800 rotate-12"></i>
                     <h4 className="font-display text-3xl z-10 text-white">TROPHIES</h4>
                     <ul className="font-mono text-sm space-y-2 mt-4 z-10 text-gray-400">
                         <li>> INSPIRE AWARD WINNER</li>
                         <li>> THINK AWARD 2ND PLACE</li>
                         <li>> CONNECT AWARD WINNER</li>
                     </ul>
                </div>
            </div>
          </div>
        );

      case Section.TEAM:
        return (
          <div className="min-h-screen pt-24 px-6 md:px-12 pb-12 bg-black">
            <div className="flex justify-between items-end mb-12">
                <h2 className="text-6xl md:text-8xl font-display text-white uppercase leading-none">The <br/><span className="text-transparent text-outline-brand">Squad</span></h2>
                <div className="font-mono text-sm text-gray-500 text-right hidden md:block">
                    OPERATIVES // 12<br/>
                    MENTORS // 03
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {TeamData.map((member, idx) => (
                    <div key={member.id} className="group relative h-[400px] border border-gray-800 overflow-hidden bg-gray-900">
                        <img 
                            src={member.imageUrl} 
                            alt={member.name} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black">
                            <h3 className="font-display text-3xl text-white uppercase">{member.name}</h3>
                            <p className="text-white font-mono text-xs">{member.role}</p>
                            <p className="text-gray-400 font-sans text-xs mt-2">{member.bio}</p>
                        </div>
                        <div className="absolute top-2 right-2 font-mono text-xs text-black bg-white px-2 py-1 font-bold">
                            0{idx + 1}
                        </div>
                    </div>
                ))}
            </div>

             <div className="mt-24 border-t border-gray-800 pt-12">
                <Marquee text="OUR SPONSORS // TECHCORP // INNOVATE INC // FUTURE LABS // " />
             </div>
          </div>
        );

       case Section.ROBOT:
        return (
            <div className="h-screen pt-16 flex flex-col md:flex-row bg-black">
                {/* Robot Viewer - Added top padding to push robot 'below' visually */}
                <div className="w-full md:w-2/3 h-[50vh] md:h-full bg-black relative border-r border-gray-800 pt-20">
                    <Robot3D />
                </div>
                <div className="w-full md:w-1/3 h-full overflow-y-auto bg-black p-8 border-l border-gray-800">
                    <h2 className="font-display text-6xl mb-2 text-white">PANDA <span className="text-transparent text-outline-brand text-2xl align-top">BOT</span></h2>
                    <p className="font-mono text-xs text-gray-500 mb-8">CONFIGURATION: OMNI-DIRECTIONAL // MONOCHROME</p>
                    
                    <div className="space-y-8">
                        <div className="border-l-2 border-white pl-4">
                            <h4 className="font-bold font-sans text-xl mb-1 text-white">DRIVETRAIN</h4>
                            <p className="text-gray-400 font-mono text-xs">Mecanum 4x4. 312RPM Motors. 1.8m/s max velocity. Custom odometry pods for sub-cm accuracy.</p>
                        </div>
                         <div className="border-l-2 border-gray-700 pl-4">
                            <h4 className="font-bold font-sans text-xl mb-1 text-white">LIFT SYSTEM</h4>
                            <p className="text-gray-400 font-mono text-xs">4-Stage Viper Slide. Reaches 36 inches in 1.2 seconds. Dual servo claw with pressure sensors.</p>
                        </div>
                         <div className="border-l-2 border-gray-700 pl-4">
                            <h4 className="font-bold font-sans text-xl mb-1 text-white">VISION</h4>
                            <p className="text-gray-400 font-mono text-xs">OpenCV Pipeline. Detects game elements at 30fps. AprilTag localization for autonomous navigation.</p>
                        </div>
                        
                        <div className="pt-8 mt-8 border-t border-gray-800">
                             <div className="flex justify-between font-mono text-xs text-gray-500 mb-2">
                                <span>SPEED</span>
                                <span>95%</span>
                             </div>
                             <div className="w-full bg-gray-800 h-1 mb-4">
                                <div className="bg-white h-1 w-[95%]"></div>
                             </div>
                             
                             <div className="flex justify-between font-mono text-xs text-gray-500 mb-2">
                                <span>TORQUE</span>
                                <span>80%</span>
                             </div>
                             <div className="w-full bg-gray-800 h-1 mb-4">
                                <div className="bg-white h-1 w-[80%]"></div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        );

      case Section.CONTACT:
        return (
          <div className="min-h-screen pt-24 px-6 md:px-12 flex flex-col md:flex-row gap-12 bg-black">
            <div className="w-full md:w-1/2 space-y-8">
                <h2 className="text-6xl font-display uppercase leading-none text-white">
                    Panda <br/><span className="text-transparent text-outline-brand">Uplink</span>
                </h2>
                <p className="font-sans text-gray-400 text-lg">
                    Have questions about the season? Want to join the crew? Access our AI uplink below.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="border border-gray-800 p-6 hover:bg-white hover:text-black transition-colors group cursor-pointer">
                        <i className="fab fa-instagram text-2xl mb-4 group-hover:scale-110 transition-transform block"></i>
                        <span className="font-mono font-bold text-sm">@ROBOCORE_FTC</span>
                    </div>
                    <div className="border border-gray-800 p-6 hover:bg-white hover:text-black transition-colors group cursor-pointer">
                        <i className="fas fa-envelope text-2xl mb-4 group-hover:scale-110 transition-transform block"></i>
                        <span className="font-mono font-bold text-sm">EMAIL US</span>
                    </div>
                </div>
            </div>
            
            <div className="w-full md:w-1/2">
                <ChatInterface />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
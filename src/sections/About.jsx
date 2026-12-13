import LazyImage from '../components/LazyImage.jsx';

const About = () => {
  return (
    
    <section className="w-full flex flex-col justify-center" id="about">
      <div className="c-space">
        <p className="head-text sm:text-3xl text-xl font-medium text-space_gradient text-center font-generalsans">ABOUT ME</p>
      
      <div className="my-10 grid xl:grid-cols-3 xl:grid-rows-2 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        <div className="col-span-3 xl:row-span-3">
          <div className="grid-container">
            <LazyImage src="/assets/grid1.png" alt="grid-1" className="w-full sm:h-[276px] h-fit object-contain" />

            <div>
              <p className="grid-headtext">I&apos;m Sai Nithin Goud K</p>
              <p className="grid-subtext">
                Founding Engineer at General Creative, an AI startup in San Francisco. I built our ads marketplace end to end: the React frontend, the Django and Python backend, and the AWS infrastructure it runs on, including the creator side and its AI studio. I also build the agent workflows that run inside the product, with multiple agents working shared tasks in production.
              </p>
              <p className="grid-subtext">
                Before this I worked as a backend engineer at Skyinfolab and interned at Nuubi on a real-time learning platform. My stack is Python and TypeScript, React and Django, PostgreSQL, Redis, and Kafka, with ML when the product calls for it. I hold an M.S. in Computer Science from the University of Cincinnati.
              </p>

            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default About;

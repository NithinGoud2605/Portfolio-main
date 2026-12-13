import { workExperiences } from '../constants/index.js';

const typeBadge = {
  work: { label: 'Work', className: 'bg-blue-500/15 text-blue-300 border-blue-400/30' },
  education: { label: 'Education', className: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' },
};

const WorkExperience = () => {
  return (
    <section className="w-full flex flex-col justify-center" id="work">
      <div className="c-space">
        <div className="w-full text-white-600">
          <p className="head-text sm:text-3xl text-xl font-medium text-space_gradient text-center font-generalsans">ROAD MAP</p>

          <div className="work-container">
            <div className="work-content">
              <ol className="sm:py-10 py-5 sm:px-5 px-2.5">
                {workExperiences.map((item) => {
                  const badge = typeBadge[item.type] ?? typeBadge.work;
                  return (
                    <li key={item.id} className="work-content_container group">
                      <div className="flex flex-col h-full justify-start items-center py-2">
                        <div className="work-content_logo flex items-center justify-center overflow-hidden">
                          {/* Plain img: the roadmap logos are small and must never stay hidden behind a lazy observer. */}
                          <img
                            className="w-full h-full object-contain"
                            src={item.icon}
                            alt={`${item.name} logo`}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <div className="work-content_bar" />
                      </div>

                      <div className="sm:p-5 px-2.5 py-5">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <p className="font-bold text-white-800">{item.name}</p>
                          <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${badge.className}`}>
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-sm mb-4">
                          {item.pos} <span className="text-white-500">·</span> <span className="text-white-700">{item.duration}</span>
                        </p>
                        <ul className="space-y-2 list-disc pl-5 marker:text-white-500">
                          {item.points.map((point) => (
                            <li key={point} className="group-hover:text-white transition-all ease-in-out duration-500">
                              {point}
                            </li>
                          ))}
                        </ul>
                        {item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {item.tags.map((tag) => (
                              <span key={tag} className="text-xs px-2 py-1 rounded-md bg-black-300 border border-white/10 text-white-700">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import Image from "astro/components/Image.astro";
import { Button } from "./ui/button";

interface Achievement {
  id: number;
  company?: string;
  institution?: string;
  role?: string;
  degree?: string;
  period: string;
  logo?: string;
  achievements: string[];
  tags?: string[];
}

interface ExperienceEducationProps {
  workExperience: Achievement[];
  education: Achievement[];
}

const ExperienceEducation: React.FC<ExperienceEducationProps> = ({
  workExperience,
  education,
}) => {
  return (
    <section
      id="experience"
      className="w-full max-w-6xl mx-auto dark:bg-gray-900 bg-white border border-gray-300 dark:border-[#1F2937] shadow-2xs rounded-lg p-8 scroll-mt-16"
    >
      <Tabs defaultValue="experience" className="w-full">
        <TabsList className="grid grid-cols-2 w-full rounded-md mb-2 bg-gray-100 dark:bg-[#1F2937]">
          <TabsTrigger
            className="cursor-pointer rounded-md  shadow-2xl dark:data-[state=active]:bg-[#030712]"
            value="experience"
          >
            Experience
          </TabsTrigger>
          <TabsTrigger
            className="cursor-pointer rounded-md   shadow-2xl dark:data-[state=active]:bg-[#030712]"
            value="education"
          >
            Education
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="experience"
          className="flex flex-col-reverse gap-10"
        >
          {workExperience.map((job) => (
            <div
              key={job.id}
              className="border-l-4 border-blue-500 pl-6 relative"
            >
              <div className="flex items-start gap-4">
                {!job.logo ? null : (
                  <img src={job.logo} className="w-12 h-12" alt={job.company} />
                )}

                <div className="flex-1">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                        {job.company}
                      </h3>
                      <p className="text-gray-900 font-semibold dark:text-gray-400 ">
                        {job.role}
                      </p>
                    </div>
                    <span className="text-gray-400 dark:text-gray-500 text-sm mt-2 sm:mt-0">
                      {job.period}
                    </span>
                  </div>

                  {/* Achievements */}
                  <ul className="space-y-2 flex flex-col justify-center list-disc items-start mt-4">
                    {job.achievements.map((achievement, index) => (
                      <li
                        key={index}
                        className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-center"
                      >
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  {job.tags && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-full text-sm border border-gray-300 dark:border-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="education" className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="border-l-4 border-green-500 pl-6 relative"
            >
              <div className="flex items-start gap-4">
                {/* Institution Logo */}
                <div className="shrink-0 w-12 h-12  rounded-full flex items-center justify-center text-white font-bold text-sm">
                  <a
                    href="https://uccuyo.edu.ar/"
                    aria-label={`${edu.institution} website`}
                  >
                    <img
                      src={`${edu.logo}`}
                      className="rounded-full"
                      alt={edu.institution}
                    />
                  </a>
                </div>
                <div className="flex flex-col items-start w-full gap-2">
                  <div className="flex-1 w-full">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                          {edu.institution}
                        </h3>
                        <p className="text-gray-900 dark:text-gray-400 font-medium">
                          {edu.degree}
                        </p>
                      </div>
                      <span className="text-gray-400 dark:text-gray-500 text-sm mt-2 sm:mt-0">
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <Button asChild>
                    <a
                      className="bg-gray-100 dark:bg-white px-3 py-1 hover:bg-gray-300 dark:hover:bg-gray-300 transition-all rounded-lg text-sm text-gray-800 dark:text-black flex items-center gap-2"
                      href="https://front-end-ecommerce-chelitas.vercel.app/"
                      target="_BLANK"
                    >
                      <svg
                        className=""
                        xmlns="http://www.w3.org/2000/svg"
                        width="1.2em"
                        height="1.2em"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        >
                          <path d="M20.5 9.035a9.004 9.004 0 0 0-17 0m17 0c.324.928.5 1.926.5 2.965a9 9 0 0 1-.5 2.966m0-5.931h-17m0 0A9 9 0 0 0 3 12a9 9 0 0 0 .5 2.966m0 0a9.004 9.004 0 0 0 17 0m-17 0h17" />
                          <path d="M12 21c4.97-4.97 4.97-13.03 0-18c-4.97 4.97-4.97 13.03 0 18" />
                        </g>
                      </svg>{" "}
                      <span className="text-[12px]">Final Year Project</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default ExperienceEducation;

import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '91e'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', 'c29'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', 'cb4'),
            routes: [
              {
                path: '/docs/ai-changing-learning/',
                component: ComponentCreator('/docs/ai-changing-learning/', '74c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-changing-learning/ai-as-a-paradigm-shift',
                component: ComponentCreator('/docs/ai-changing-learning/ai-as-a-paradigm-shift', 'ec7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-changing-learning/limitations-risks',
                component: ComponentCreator('/docs/ai-changing-learning/limitations-risks', '368'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-changing-learning/personalized-learning-with-ai',
                component: ComponentCreator('/docs/ai-changing-learning/personalized-learning-with-ai', 'b53'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-changing-learning/types-of-ai-technologies-in-learning',
                component: ComponentCreator('/docs/ai-changing-learning/types-of-ai-technologies-in-learning', 'f4a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-learning-system/ai-first-universities',
                component: ComponentCreator('/docs/ai-learning-system/ai-first-universities', 'e82'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-learning-system/how-teachers-will-evolve',
                component: ComponentCreator('/docs/ai-learning-system/how-teachers-will-evolve', '453'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-learning-system/next-gen-classrooms',
                component: ComponentCreator('/docs/ai-learning-system/next-gen-classrooms', 'a85'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-learning-system/vision-for-2030-and-beyond',
                component: ComponentCreator('/docs/ai-learning-system/vision-for-2030-and-beyond', 'de3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-tools/',
                component: ComponentCreator('/docs/ai-tools/', 'dc8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-tools/computational-thinking',
                component: ComponentCreator('/docs/ai-tools/computational-thinking', '338'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-tools/data-literacy',
                component: ComponentCreator('/docs/ai-tools/data-literacy', '6cf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-tools/human-ai-collaboration-skills',
                component: ComponentCreator('/docs/ai-tools/human-ai-collaboration-skills', 'f1f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/ai-tools/prompt-engineering',
                component: ComponentCreator('/docs/ai-tools/prompt-engineering', 'bc8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/ai-changing-learning',
                component: ComponentCreator('/docs/category/ai-changing-learning', 'fb8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/ai-learning-system',
                component: ComponentCreator('/docs/category/ai-learning-system', '5ec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/ai-tools',
                component: ComponentCreator('/docs/category/ai-tools', '54d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/foundations-of-computer-science',
                component: ComponentCreator('/docs/category/foundations-of-computer-science', 'ac1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/future-careers',
                component: ComponentCreator('/docs/category/future-careers', '2eb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/introduction',
                component: ComponentCreator('/docs/category/introduction', 'f51'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/modern-curriculum',
                component: ComponentCreator('/docs/category/modern-curriculum', '434'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/category/practical-ai-skills',
                component: ComponentCreator('/docs/category/practical-ai-skills', 'fd2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/foundations/',
                component: ComponentCreator('/docs/foundations/', '806'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/foundations/computing-systems-overview',
                component: ComponentCreator('/docs/foundations/computing-systems-overview', '5e0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/foundations/core-cs-concepts',
                component: ComponentCreator('/docs/foundations/core-cs-concepts', '04f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/foundations/historical-evolution',
                component: ComponentCreator('/docs/foundations/historical-evolution', '081'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/foundations/problem-solving-mindset',
                component: ComponentCreator('/docs/foundations/problem-solving-mindset', 'e22'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-careers/',
                component: ComponentCreator('/docs/future-careers/', '0ab'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-careers/bias-and-fairness',
                component: ComponentCreator('/docs/future-careers/bias-and-fairness', 'f55'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-careers/data-privacy',
                component: ComponentCreator('/docs/future-careers/data-privacy', '868'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-careers/ethical-use-of-ai-in-schoolwork',
                component: ComponentCreator('/docs/future-careers/ethical-use-of-ai-in-schoolwork', 'fe2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-careers/legal-concerns',
                component: ComponentCreator('/docs/future-careers/legal-concerns', '47c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/future-cs-education',
                component: ComponentCreator('/docs/future-cs-education', 'ccf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/introduction/',
                component: ComponentCreator('/docs/introduction/', '461'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/introduction/evolution-of-cs-education',
                component: ComponentCreator('/docs/introduction/evolution-of-cs-education', '7ef'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/introduction/what-ai-changed',
                component: ComponentCreator('/docs/introduction/what-ai-changed', 'cad'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/introduction/why-this-book-matters',
                component: ComponentCreator('/docs/introduction/why-this-book-matters', '6ae'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/modern-curriculum/',
                component: ComponentCreator('/docs/modern-curriculum/', 'bd0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/modern-curriculum/concept-of-augmented-students',
                component: ComponentCreator('/docs/modern-curriculum/concept-of-augmented-students', 'eef'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/modern-curriculum/integrating-ai-tools-into-coursework',
                component: ComponentCreator('/docs/modern-curriculum/integrating-ai-tools-into-coursework', 'd24'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/modern-curriculum/project-based-learning-with-ai',
                component: ComponentCreator('/docs/modern-curriculum/project-based-learning-with-ai', '056'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/modern-curriculum/why-traditional-curriculum-fails',
                component: ComponentCreator('/docs/modern-curriculum/why-traditional-curriculum-fails', '460'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/practical-ai-skills/',
                component: ComponentCreator('/docs/practical-ai-skills/', '2c8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/practical-ai-skills/how-to-build-an-ai-study-companion',
                component: ComponentCreator('/docs/practical-ai-skills/how-to-build-an-ai-study-companion', '1d7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/practical-ai-skills/ides-cloud-tools-code-assistants',
                component: ComponentCreator('/docs/practical-ai-skills/ides-cloud-tools-code-assistants', '58e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/practical-ai-skills/llm-powered-tools-in-education',
                component: ComponentCreator('/docs/practical-ai-skills/llm-powered-tools-in-education', '725'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/practical-ai-skills/rag-systems-for-students',
                component: ComponentCreator('/docs/practical-ai-skills/rag-systems-for-students', '1dd'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];

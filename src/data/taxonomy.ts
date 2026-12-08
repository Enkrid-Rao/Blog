export type SubjectId = 'math' | 'physics' | 'cs';
export type CourseId =
  | 'number-theory'
  | 'linear-algebra'
  | 'discrete-math'
  | 'mechanics'
  | 'data-structures';
export type ChapterId =
  | '01-divisibility'
  | '02-congruence'
  | '03-arithmetic-functions'
  | '04-quadratic-residues'
  | '05-primitive-roots'
  | 'la-01-vectors'
  | 'la-02-spectrum'
  | 'mech-01-kinematics'
  | 'mech-02-energy'
  | 'ds-01-basics'
  | 'ds-02-trees'
  | 'ds-03-graphs';

export type Subject = {
  id: SubjectId;
  title: string;
  en: string;
  description: string;
  status: 'active' | 'planned';
};

export type Course = {
  id: CourseId;
  subject: SubjectId;
  title: string;
  en: string;
  description: string;
  status: 'active' | 'planned';
};

export type Chapter = {
  id: ChapterId;
  course: CourseId;
  index: string;
  order: number;
  title: string;
  description: string;
};

export const subjects: Record<SubjectId, Subject> = {
  math: {
    id: 'math',
    title: '数学',
    en: 'Mathematics',
    description: '数论与线性代数，以及那些值得慢慢想清楚的东西。',
    status: 'active',
  },
  physics: {
    id: 'physics',
    title: '物理',
    en: 'Physics',
    description: '从运动学到能量与动量，把经典力学的骨架搭起来。',
    status: 'active',
  },
  cs: {
    id: 'cs',
    title: '编程',
    en: 'Computer Science',
    description: '数据结构、算法与实现，从复杂度分析开始。',
    status: 'active',
  },
};

export const courses: Record<CourseId, Course> = {
  'number-theory': {
    id: 'number-theory',
    subject: 'math',
    title: '数论',
    en: 'Number Theory',
    description: '从整除与同余出发，经过数论函数、二次剩余，走到原根。',
    status: 'active',
  },
  'linear-algebra': {
    id: 'linear-algebra',
    subject: 'math',
    title: '线性代数',
    en: 'Linear Algebra',
    description: '向量、矩阵、行列式与特征值：线性代数的四个支点。',
    status: 'active',
  },
  'discrete-math': {
    id: 'discrete-math',
    subject: 'math',
    title: '离散数学',
    en: 'Discrete Mathematics',
    description: '集合、关系、图论与组合。筹备中。',
    status: 'planned',
  },
  mechanics: {
    id: 'mechanics',
    subject: 'physics',
    title: '经典力学',
    en: 'Classical Mechanics',
    description: '位置、速度、力与能量：经典力学的第一遍。',
    status: 'active',
  },
  'data-structures': {
    id: 'data-structures',
    subject: 'cs',
    title: '数据结构与算法',
    en: 'Data Structures & Algorithms',
    description: '复杂度、二分、树状数组、线段树、并查集与图的遍历。',
    status: 'active',
  },
};

export const chapters: Record<ChapterId, Chapter> = {
  '01-divisibility': {
    id: '01-divisibility',
    course: 'number-theory',
    index: '01',
    order: 1,
    title: '第一章 整除',
    description: '整除、最大公约数与算术基本定理。',
  },
  '02-congruence': {
    id: '02-congruence',
    course: 'number-theory',
    index: '02',
    order: 2,
    title: '第二章 同余',
    description: '把等式换成同余，把除法换成逆元。',
  },
  '03-arithmetic-functions': {
    id: '03-arithmetic-functions',
    course: 'number-theory',
    index: '03',
    order: 3,
    title: '第三章 数论函数',
    description: '从数论函数出发，一路走到莫比乌斯反演。',
  },
  '04-quadratic-residues': {
    id: '04-quadratic-residues',
    course: 'number-theory',
    index: '04',
    order: 4,
    title: '第四章 二次剩余',
    description: '模 p 之下的平方，以及判别它们的符号。',
  },
  '05-primitive-roots': {
    id: '05-primitive-roots',
    course: 'number-theory',
    index: '05',
    order: 5,
    title: '第五章 原根',
    description: '一个数的次数，和它生成的乘法群。',
  },
  'la-01-vectors': {
    id: 'la-01-vectors',
    course: 'linear-algebra',
    index: '01',
    order: 1,
    title: '第一章 向量与矩阵',
    description: '线性组合、基，以及矩阵所代表的线性变换。',
  },
  'la-02-spectrum': {
    id: 'la-02-spectrum',
    course: 'linear-algebra',
    index: '02',
    order: 2,
    title: '第二章 行列式与特征值',
    description: '用一个数判断可逆，用一组方向理解变换。',
  },
  'mech-01-kinematics': {
    id: 'mech-01-kinematics',
    course: 'mechanics',
    index: '01',
    order: 1,
    title: '第一章 运动与力',
    description: '描述运动，再用牛顿定律解释它。',
  },
  'mech-02-energy': {
    id: 'mech-02-energy',
    course: 'mechanics',
    index: '02',
    order: 2,
    title: '第二章 能量与动量',
    description: '两条守恒律，和它们各自适用的场景。',
  },
  'ds-01-basics': {
    id: 'ds-01-basics',
    course: 'data-structures',
    index: '01',
    order: 1,
    title: '第一章 算法基础',
    description: '复杂度分析与二分查找。',
  },
  'ds-02-trees': {
    id: 'ds-02-trees',
    course: 'data-structures',
    index: '02',
    order: 2,
    title: '第二章 树状结构',
    description: '树状数组与线段树：把区间问题拆成树。',
  },
  'ds-03-graphs': {
    id: 'ds-03-graphs',
    course: 'data-structures',
    index: '03',
    order: 3,
    title: '第三章 图论入门',
    description: '并查集、DFS 与 BFS。',
  },
};

export const chapterList = Object.values(chapters).sort((a, b) => a.order - b.order);

export const courseList = Object.values(courses);

export function getChaptersForCourse(courseId: CourseId) {
  return chapterList.filter((chapter) => chapter.course === courseId);
}

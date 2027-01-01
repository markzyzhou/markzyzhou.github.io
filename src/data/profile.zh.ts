// 网站的全部中文内容。英文版在 profile.ts，改了一边记得改另一边。
import { profile as en, type Role, type Project } from './profile';

export const profile = {
  ...en, // 名字、邮箱和链接与英文版共用
  title: 'Compute SRE 技术负责人',
  headline: '我在都柏林的 TikTok 负责计算基础设施稳定性。',
  about:
    '我的工作包括计算基础设施、Kubernetes 平台，以及相关的运维工具和 AI Agent。加入 TikTok 之前，我在华为工作了六年，先在深圳做软件开发，后来到爱尔兰做 SRE 和解决方案架构师。',
  description:
    'Mark Zhou，都柏林 TikTok Compute SRE 技术负责人，从事 Kubernetes、基础设施稳定性和运维 AI Agent 相关工作。',
};

// 最新的放最前面。
export const roles: Role[] = [
  {
    title: '技术负责人，Compute SRE',
    org: 'TikTok',
    place: '都柏林',
    start: '2026-05',
    kind: 'tiktok',
    text: '负责计算基础设施和 Kubernetes 平台工程，重点是稳定性和可观测性。同时参与运维管理平台建设，并用 AI Agent 提升运维效率。',
  },
  {
    title: 'SRE 工程师',
    org: 'TikTok',
    place: '爱尔兰',
    start: '2024-10',
    end: '2026-05',
    kind: 'tiktok',
    text: '负责 oncall 保障和故障响应、巡检和告警建设。同时参与运维平台提效和机房裁撤，并深入研究 Kubernetes 组件。',
  },
  {
    title: '解决方案架构师',
    org: '华为',
    place: '爱尔兰',
    start: '2023-09',
    end: '2024-10',
    kind: 'huawei',
    text: '与软件合作伙伴一起，将他们的产品与华为云服务、云数据库和 Kubernetes 平台集成。在 2024 年巴黎 KubeCon 上对接云原生厂商，建立合作关系。',
  },
  {
    title: 'SRE 工程师',
    org: '华为',
    place: '爱尔兰',
    start: '2021-09',
    end: '2023-09',
    kind: 'huawei',
    text: 'Kubernetes、负载均衡和 MLOps 平台的 SRE 负责人，工作包括版本升级、自动化部署、监控、成本管理和容灾演练。Kubernetes 平台运行期间没有发生事故。获得华为“未来之星”奖。',
  },
  {
    title: '软件工程师',
    org: '华为',
    place: '深圳',
    start: '2018-07',
    end: '2021-08',
    kind: 'huawei',
    text: '在华为 2012 实验室从事开源工作，参与 Apache ServiceComb 和 openEuler 社区。',
  },
  {
    title: '智能科学与技术，学士',
    org: '北京邮电大学',
    start: '2014-09',
    end: '2018-06',
    kind: 'study',
  },
];

export const projects: Project[] = [
  {
    name: '欧洲业务从虚拟机迁移到容器',
    context: '华为消费者业务，SRE 负责人',
    problem: '华为消费者业务的欧洲服务要从虚拟机迁移到容器。',
    work: '我负责迁移中的 SRE 工作：容器网络规划、资源选型、平台能力建设、监控大盘，以及进度跟踪和风险控制。',
    result: '迁移达成目标，过程中没有发生事故。',
  },
  {
    name: '降低机器学习平台的 GPU 成本',
    context: '华为消费者业务，SRE 负责人',
    problem: 'MLOps 平台包括训练和推理两部分，GPU 资源管理是其中一项工作。',
    work: '我负责平台运维，引入了 GPU 分时复用和资源共享策略。',
    result: 'GPU 成本明显下降，平台运行期间没有发生事故。',
  },
  {
    name: '开源：Apache ServiceComb 和 openEuler',
    context: '华为 2012 实验室，软件工程师',
    problem: '我的第一份工作是做开源，既开发功能，也参与社区运营。',
    work: '我为 Apache ServiceComb 开发功能、撰写技术文章；在 openEuler 社区，与高校生物信息实验室合作，开发面向该领域的 Arm64 发行版。',
    result: '成为 ServiceComb contributor，并发布了 openEuler 生物信息发行版。',
  },
];

export const skills = [
  { label: '平台', text: 'Kubernetes、容器、负载均衡、MLOps 和 GPU 调度、公有云' },
  { label: '运维', text: 'Oncall 和故障响应、监控告警、容灾、成本管理' },
  { label: '工具', text: 'Python、Linux、Shell' },
  { label: '语言', text: '中文（母语）、英文（流利）' },
];

export const ui = {
  experience: '工作经历和教育',
  projects: '过往项目',
  skills: '技能和语言',
  email: '邮件',
  contactBefore: '想聊工作机会或项目，请写信到 ',
  contactAfter: '。',
};

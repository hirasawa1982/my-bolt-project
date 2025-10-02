import { SlideData } from '../types/slide';

export const slides: SlideData[] = [
  {
    id: 1,
    title: "自己紹介と得意分野",
    content: {
      heading: "自己紹介と得意分野",
      body: "ソフトウェア開発・検証業務を20年近く経験し、Excel自動化やVBAによる効率化ツールの開発を得意としています。特に、検証業務や進捗管理の自動化で作業時間削減を実現し、チーム全体の生産性向上に貢献してきました。",
      bulletPoints: [
        "Excel自動化・VBAツール開発",
        "検証業務効率化・進捗管理支援", 
        "データ整理・分析（Excel、マクロ活用）",
        "チーム教育・業務改善提案"
      ]
    },
    icon: "User",
    bgColor: "bg-gradient-to-br from-slate-50 to-blue-50"
  },
  {
    id: 2,
    title: "実績①",
    content: {
      heading: "進捗管理・評価支援ツールの自動化",
      body: "検証業務において、進捗入力や評価結果のレポート作成をVBAで自動化しました。これにより、手作業では数時間かかっていた集計作業を数分で完了可能に。部署内で標準ツールとして定着し、プロジェクト全体の効率化に貢献しました。"
    },
    icon: "CheckCircle",
    bgColor: "bg-gradient-to-br from-slate-50 to-green-50"
  },
  {
    id: 3,
    title: "実績②",
    content: {
      heading: "チーム全体の作業効率向上",
      body: "自動化検証シナリオをVBA化し、作業時間を約30％削減。加えて、新人向けの簡易マニュアルを整備し、教育コストの削減と早期戦力化を実現しました。顧客との要件調整を通じて無駄な作業を削減し、業務の最適化に成功しています。"
    },
    icon: "BarChart3",
    bgColor: "bg-gradient-to-br from-slate-50 to-blue-50"
  },
  {
    id: 4,
    title: "提案①",
    content: {
      heading: "中小企業のExcel業務を効率化",
      body: "手作業で行っている帳票作成や在庫・売上集計を、自動化マクロにより大幅に効率化できます。さらに、グラフやダッシュボードを組み込むことで、経営状況の可視化を支援。日常的なExcel業務をスピードアップし、人的リソースの有効活用を可能にします。"
    },
    icon: "Lightbulb",
    bgColor: "bg-gradient-to-br from-slate-50 to-green-50"
  },
  {
    id: 5,
    title: "提案②",
    content: {
      heading: "導入から教育・改善までの伴走支援",
      body: "Excel自動化ツールの導入だけでなく、社員向けのトレーニングやマニュアル整備も対応します。属人化を防ぎ、長期的に運用できる仕組みを構築。中小企業の成長に合わせ、将来的なシステム化やさらなる改善提案まで伴走いたします。"
    },
    icon: "Settings",
    bgColor: "bg-gradient-to-br from-slate-50 to-blue-50"
  }
];
export type ContributionStatus =
  | "Merged"
  | "Open"
  | "Closed"
  | "Review Submitted";

export interface OpenSourceMergedPR {
  id: string;
  label: string;
  repository: string;
  prNumber: number;
  title?: string;
  url: string;
  status: "Merged";
  category?: string;
  description: string;
}

export interface OpenSourceIssue {
  id: string;
  label: string;
  repository: string;
  issueNumber: number;
  title: string;
  url: string;
  status: "Open" | "Closed";
  resolution?: string;
  category: string;
  description: string;
}

export interface OpenSourceCodeReview {
  id: string;
  label: string;
  repository: string;
  prNumber: number;
  title: string;
  url: string;
  status: "Review Submitted";
  description: string;
}

export const mergedContributions: OpenSourceMergedPR[] = [
  {
    id: "jenkins-pr-28008",
    label: "Jenkins Core",
    repository: "jenkinsci/jenkins",
    prNumber: 28008,
    url: "https://github.com/jenkinsci/jenkins/pull/28008",
    status: "Merged",
    category: "Jenkins Core",
    description: "Open-source contribution to the Jenkins core codebase.",
  },
  {
    id: "jenkins-io-pr-9855",
    label: "Jenkins.io",
    repository: "jenkins-infra/jenkins.io",
    prNumber: 9855,
    title: "Add URL parameter support for roadmap filters",
    url: "https://github.com/jenkins-infra/jenkins.io/pull/9855",
    status: "Merged",
    description:
      "Added URL-based filtering support to the Jenkins public roadmap, allowing users to share and bookmark filtered roadmap views.",
  },
  {
    id: "jenkins-io-pr-9873",
    label: "Jenkins.io",
    repository: "jenkins-infra/jenkins.io",
    prNumber: 9873,
    title: "Feedback form accessibility fix",
    url: "https://github.com/jenkins-infra/jenkins.io/pull/9873",
    status: "Merged",
    category: "Accessibility",
    description:
      "Fixed the feedback form's Unhelpful label association so that it correctly references its corresponding radio button.",
  },
  {
    id: "owasp-cheatsheets-pr-3199",
    label: "OWASP Cheat Sheet Series",
    repository: "OWASP/CheatSheetSeries",
    prNumber: 3199,
    title: "Python pickle hardening",
    url: "https://github.com/OWASP/CheatSheetSeries/pull/3199",
    status: "Merged",
    category: "Security",
    description:
      "Security-related contribution to the OWASP Cheat Sheet Series addressing Python pickle hardening.",
  },
  {
    id: "pugdom-pr-65",
    label: "Pugdom",
    repository: "Pugdom/pugdom",
    prNumber: 65,
    url: "https://github.com/Pugdom/pugdom/pull/65",
    status: "Merged",
    description: "Open-source contribution to the Pugdom project.",
  },
];

export const reportedIssues: OpenSourceIssue[] = [
  {
    id: "jenkins-io-issue-9887",
    label: "Jenkins.io",
    repository: "jenkins-infra/jenkins.io",
    issueNumber: 9887,
    title:
      "Roadmap filter checkboxes have no accessible labels and emit invalid HTML",
    url: "https://github.com/jenkins-infra/jenkins.io/issues/9887",
    status: "Open",
    category: "Accessibility / Bug",
    description:
      "Reported that the eight roadmap filter checkboxes lack properly associated accessible labels and produce invalid HTML.",
  },
  {
    id: "jenkins-io-issue-9872",
    label: "Jenkins.io",
    repository: "jenkins-infra/jenkins.io",
    issueNumber: 9872,
    title: "Feedback form: Unhelpful radio label references the wrong input",
    url: "https://github.com/jenkins-infra/jenkins.io/issues/9872",
    status: "Closed",
    resolution: "Completed",
    category: "Accessibility / Bug",
    description:
      "Reported an incorrect label association in the feedback form. The Unhelpful label should reference the corresponding radio button.",
  },
  {
    id: "jenkins-core-issue-28076",
    label: "Jenkins Core",
    repository: "jenkinsci/jenkins",
    issueNumber: 28076,
    title: "Run#delete() does not allow retry after a failed deletion",
    url: "https://github.com/jenkinsci/jenkins/issues/28076",
    status: "Open",
    category: "Bug",
    description:
      "Reported a Jenkins Core issue where a failed run deletion cannot be retried.",
  },
  {
    id: "generic-webhook-trigger-issue-395",
    label: "Generic Webhook Trigger Plugin",
    repository: "jenkinsci/generic-webhook-trigger-plugin",
    issueNumber: 395,
    title: "Bearer token authentication fails in Generic Webhook Trigger",
    url: "https://github.com/jenkinsci/generic-webhook-trigger-plugin/issues/395",
    status: "Open",
    category: "Bug / Authentication",
    description:
      "Reported an authentication problem involving the plugin's documented bearer-token authentication methods.",
  },
];

export const codeReviews: OpenSourceCodeReview[] = [
  {
    id: "jenkins-review-28191",
    label: "Jenkins Core",
    repository: "jenkinsci/jenkins",
    prNumber: 28191,
    title: "ApiTokenStore logging improvement",
    url: "https://github.com/jenkinsci/jenkins/pull/28191",
    status: "Review Submitted",
    description: "Technical review submitted.",
  },
];

import labels from '@libs/automation/infrastructure/adapters/services/processAutomation/config/codeReview/labels.json';

export enum LabelType {
    PERFORMANCE_AND_OPTIMIZATION = 'performance_and_optimization',
    SECURITY = 'security',
    ERROR_HANDLING = 'error_handling',
    REFACTORING = 'refactoring',
    MAINTAINABILITY = 'maintainability',
    POTENTIAL_ISSUES = 'potential_issues',
    CODE_STYLE = 'code_style',
    DOCUMENTATION_AND_COMMENTS = 'documentation_and_comments',
    KODY_RULES = 'kody_rules',
    BREAKING_CHANGES = 'breaking_changes',
    BUG = 'bug',
    PERFORMANCE = 'performance',
    CROSS_FILE = 'cross_file',
    BUSINESS_LOGIC = 'business_logic',
    /** A scanner's finding, not the model's. See libs/code-review/infrastructure/analyzers. */
    DETERMINISTIC = 'deterministic',
    /** A change that breaks the repository's coding-agent instructions (CLAUDE.md, AGENTS.md, ...). */
    REPO_INSTRUCTION = 'repo_instruction',
    /** A team-defined custom agent's finding; the agent's own name and color are on the suggestion. */
    CUSTOM_AGENT = 'custom_agent',
}

const getLabelShield = (label: string) => {
    const labelData = labels.find((labelData) => labelData.type === label);
    return labelData ? `**${labelData.name}**` : '';
};

/**
 * The tag of a suggestion: a custom agent's finding shows the agent's own
 * name (#2172); every other finding shows its label's tag.
 */
const getSuggestionShield = (suggestion: {
    label?: string;
    customAgent?: { name: string; color?: string };
}): string => {
    const agentName = suggestion?.customAgent?.name
        ?.replace(/[[\]*]/g, '')
        .trim();
    if (suggestion?.label === LabelType.CUSTOM_AGENT && agentName) {
        return `**${agentName}**`;
    }
    return suggestion?.label ? getLabelShield(suggestion.label) : '';
};

export { getLabelShield, getSuggestionShield };

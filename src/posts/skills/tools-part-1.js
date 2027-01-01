const post = {
    blocks: [
        { type: "p", text: "Most Git stress comes from two things: branches that live too long, and not knowing how to undo. Both can be fixed." },

        { type: "h2", text: "A simple workflow" },
        { type: "flow", caption: "Aim for branches that live for a day or two, not weeks.", steps: [
            ["Branch", "from the latest main"],
            ["Commit", "small steps"],
            ["Push", "open a merge request"],
            ["Review and CI"],
            ["Merge", "delete the branch"],
        ] },
        { type: "p", text: "Large unfinished work can still go to main behind a feature flag. It's easier to review ten small changes than one big one." },

        { type: "h2", text: "Commits that help later" },
        { type: "code", lang: "text", code: `Fix duplicate reminders after a timezone change

The job compared local times, so users who travelled
got the same reminder twice. Compare UTC times instead.` },
        { type: "p", text: "The code shows what changed. The message should say why, because that's what the next person will be looking for." },

        { type: "h2", text: "How to undo" },
        { type: "table", head: ["Situation", "Command"], rows: [
            ["Discard changes in one file", "git restore file.txt"],
            ["Unstage a file but keep the changes", "git restore --staged file.txt"],
            ["Change the last commit, not pushed yet", "git commit --amend"],
            ["Undo the last commit but keep the work", "git reset --soft HEAD~1"],
            ["Undo a commit that others already have", "git revert COMMIT"],
            ["Find a commit you thought was lost", "git reflog"],
        ] },
        { type: "p", text: "The important line is between revert and reset. revert adds a new commit and is safe on shared branches. reset rewrites history, so use it only on your own work." },

        { type: "h2", text: "Rebase or merge?" },
        { type: "ul", items: [
            ["Rebase your own branch", "to bring it up to date before review."],
            ["Never rebase a branch that others use", "their history will no longer match."],
            ["Push with --force-with-lease", "it stops you from overwriting a colleague's work, unlike --force."],
        ] },

        { type: "h2", text: "Find the commit that broke it" },
        { type: "code", lang: "bash", code: `git bisect start
git bisect bad                 # the current version is broken
git bisect good v2.3.0         # this one worked
git bisect run npm test        # Git tests versions until it finds the first bad one
git bisect reset` },
        { type: "p", text: "With 1,000 commits in between, this needs about ten steps." },

        { type: "h2", text: "GitLab and Bitbucket" },
        { type: "table", head: ["", "GitLab", "Bitbucket"], rows: [
            ["Name for a review", "Merge request", "Pull request"],
            ["Built-in CI", ".gitlab-ci.yml", "bitbucket-pipelines.yml"],
            ["Can run on your servers", "Yes", "Yes, with Data Center"],
            ["Strong point", "Everything in one product", "Works closely with Jira"],
        ] },
        { type: "p", text: "Set these rules in either one: protect main, require a green pipeline and one approval, and delete branches after merging." },

        { type: "h2", text: "Better reviews" },
        { type: "ul", items: [
            ["Keep them small", "people find far more problems in 200 lines than in 2,000."],
            ["Explain how to test it", "and add a screenshot for visual changes."],
            ["Say what is blocking", "mark small suggestions as optional."],
            ["Let tools argue about style", "formatters and linters should settle it before a person looks."],
        ] },

        { type: "h2", text: "If a secret gets committed" },
        { type: "p", text: "Change the secret first, right away. Removing it from the history is not enough, because copies may already exist." },
    ],
};

export default post;

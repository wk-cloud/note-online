# Git 跨功能分支修复Bug指南

核心原则是：**不要在你当前的 `feature/A` 上直接改别人功能的 bug**。否则 A 分支会混入无关改动，提测和合 `main` 时容易被带出去。正确做法是：**先隔离当前开发工作，再按 bug 归属切独立修复分支，修完回到正确分支链路合入。**

## 1. 先判断 bug 归属

| bug 情况                                  | 修复分支从哪里切                                 | 修完合到哪里                                                                |
| ----------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| 已上线/`main` 上的稳定代码 bug            | 从 `origin/main` 切 `bugfix/xxx` 或 `hotfix/xxx` | 先合 `test` 验证，验收后合回 `main`                                         |
| 别人待测功能 B 的 bug，B 还有 `feature/B` | 从 `origin/feature/B` 切 `bugfix/B-xxx`          | 先合回 `feature/B`，再由 `feature/B → test` 提测；验收后 `feature/B → main` |
| B 功能已经合入 `main`                     | 从 `origin/main` 切 `bugfix/xxx`                 | 按 main bug 流程走                                                          |
| 不确定/跨功能冲突                         | 先找 B 负责人确认修复归属和目标分支              | 不要直接改 `test` 或你的 `feature/A`                                        |

关键：**待测功能的 bug，修复源头应回到对应功能分支；已上线 bug 才从 main 切 hotfix/bugfix。**

## 2. 具体操作步骤

先保护你当前 `feature/A` 的未完成工作：

```bash
git status
git stash push -u -m "WIP: feature/A 开发中"
git fetch origin
```

然后按归属切修复分支：

```bash
# 情况一：已上线/main bug
git switch -c bugfix/xxx origin/main

# 情况二：别人待测功能 B 的 bug
git switch -c bugfix/B-xxx origin/feature/B
```

修复、提交、自测：

```bash
git add .
git commit -m "fix: 修复 B 功能 xxx 问题"
git push -u origin bugfix/B-xxx
```

如果修的是 `feature/B` 的 bug，合回 B 功能分支：

```bash
git switch feature/B
git pull origin feature/B
git merge --no-ff bugfix/B-xxx
git push origin feature/B
```

再由 `feature/B → test` 提测，注意方向不要反：

```bash
git switch test
git pull origin test
git merge --no-ff feature/B
# 有冲突在 test 上解决，解决后重新自测
git push origin test
```

测试通过后，按规范：

```bash
git switch feature/B
git fetch origin
git merge origin/main        # 同步最新 main，冲突在功能分支解决
git push origin feature/B

git switch main
git pull origin main
git merge --no-ff feature/B  # 合回来源必须是功能分支，不是 test
git push origin main
```

最后清理修复分支，并回到你原来的开发：

```bash
git branch -d bugfix/B-xxx
git switch feature/A
git stash pop
```

## 3. 如果你当前开发不方便 stash

可以用 `git worktree` 另开一个工作目录修 bug，不打断当前 `feature/A`：

```bash
git worktree add ../repo-bugfix -b bugfix/B-xxx origin/feature/B
cd ../repo-bugfix
# 修复、提交、推送
```

修完再回原目录继续开发。

## 4. 必须避免

- **不要在 `feature/A` 上直接提交别人功能的修复**。
- **不要从 `test` 切修复分支**，也不要把 `test` 合进 `feature/A`。
- **不要直接改 `test` 后只留在 `test`**，修复必须回到功能分支或 main 的正确链路。
- 如果已经误在 `feature/A` 提交了修复，应把该提交 `cherry-pick` 到正确修复分支，然后在 `feature/A` 上 `revert` 或回退该提交，确保 A 分支只含 A 功能改动。
- 多人协作时不要直接往别人的 `feature/B` 强推，先建 `bugfix/B-xxx` 分支，走 PR/MR 让负责人确认。

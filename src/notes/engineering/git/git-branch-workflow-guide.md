# Git 分支工作流指南：main、feature/xxx 与 test 的完整协作流程

下面按 **主分支 `main`、功能分支 `feature/xxx`、测试分支 `test`** 总结完整流程。

## 1. 分支职责

| 分支          | 职责             | 原则                                 |
| ------------- | ---------------- | ------------------------------------ |
| `main`        | 稳定分支         | 只接收已验证功能，不直接开发         |
| `feature/xxx` | 单个功能开发分支 | 从 `main` 切出，只包含本功能         |
| `test`        | 测试/联调分支    | 接收功能分支提测，可包含多个待测功能 |

核心流向：

```text
main ──切出──> feature/xxx ──提测──> test
                    │
                    └──测试通过后──> main
```

**提测是 `feature -> test`，合回是 `feature -> main`，不是 `test -> main`。**


## 2. 完整流程

### 2.1 从 `main` 切功能分支

```bash
git checkout main
git pull origin main
git checkout -b feature/xxx
```

要求：

- 新功能一律从 `main` 切
- 不从 `test` 切功能分支
- 功能分支只做本功能，不混入其他需求

---

### 2.2 功能开发

在 `feature/xxx` 上开发、提交、自测。

```bash
git add .
git commit -m "feat: xxx"
git push -u origin feature/xxx
```

开发期间如果 `main` 有更新，建议定期同步：

```bash
git checkout feature/xxx
git fetch origin
git merge origin/main
```

解决冲突并自测。


### 2.3 提测前同步 `main`

合并到测试分支前，先确保功能分支基于最新稳定代码：

```bash
git checkout feature/xxx
git fetch origin
git merge origin/main
# 有冲突则解决，重新自测
```

如果 `main` 没更新，可跳过。


### 2.4 可选：用临时分支预演 `test` 冲突

如果担心直接合 `test` 冲突多，可以建临时分支预演，**不要直接把 `origin/test` 合进功能分支**，避免污染功能分支。

```bash
git checkout feature/xxx
git checkout -b tmp/xxx-premerge-test
git fetch origin
git merge origin/test
# 解决冲突、自测
```

预演后：

- 提测可用临时分支合 `test`
- 合回 `main` 仍用干净的 `feature/xxx`
- 临时分支用完删除


### 2.5 合并到测试分支提测

方向：`feature/xxx -> test`

```bash
git checkout test
git pull origin test
git merge feature/xxx
git push origin test
```

如果在 `test` 上发生冲突：

```bash
git status
# 打开冲突文件，人工合并，删除冲突标记
git add 冲突文件
git commit
git push origin test
```

注意：

- 不要无脑 `--ours` / `--theirs` 覆盖
- 涉及别人代码时找负责人确认
- 解决冲突后必须重新自测
- 冲突复杂可 `git merge --abort` 中止


### 2.6 测试期间修 Bug

原则：**在功能分支修，再合到测试分支。**

```bash
git checkout feature/xxx
# 修改代码
git add .
git commit -m "fix: xxx"
git push origin feature/xxx

git checkout test
git pull origin test
git merge feature/xxx
git push origin test
```

如果 Bug 已经在 `test` 上直接修了，要把修复同步回功能分支，例如 `cherry-pick`，不能只留在 `test`。


### 2.7 测试通过后合回 `main`

合回来源必须是**功能分支**，不是测试分支。

```bash
# 1. 功能分支同步最新 main
git checkout feature/xxx
git fetch origin
git merge origin/main
# 解决冲突并自测

# 2. 切 main 并更新
git checkout main
git pull origin main

# 3. 功能分支合回 main
git merge --no-ff feature/xxx

# 4. 推送 main
git push origin main
```

如果用 PR/MR：

```text
feature/xxx -> main
```

确认只包含本次功能提交，Code Review 和 CI 通过后合并。

**禁止：**

```bash
test -> main
```

因为 `test` 可能包含其他未验收功能。


### 2.8 清理分支

```bash
git branch -d feature/xxx
git push origin --delete feature/xxx
```


## 3. 冲突处理原则

| 场景                                      | 处理位置                       |
| ----------------------------------------- | ------------------------------ |
| 提测合并 `feature -> test` 冲突           | 在 `test` 上解决               |
| 合回 `main` 前同步 `main -> feature` 冲突 | 在 `feature` 上解决            |
| 担心 `test` 冲突多                        | 用临时分支预演，不污染功能分支 |
| 复杂冲突                                  | 找相关人确认，解决后重新自测   |


## 4. 一句话总结

**`main` 保持稳定；新功能从 `main` 切 `feature/xxx`；开发完先同步 `main`，再 `feature -> test` 提测；测试期间在功能分支修 Bug 并同步到 `test`；测试通过后，`feature/xxx` 同步最新 `main`，再 `feature -> main` 合回；全程不要把 `test` 直接合进 `main`，也不要把 `test` 长期合进功能分支污染它。**

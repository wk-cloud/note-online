# 第 二 章 初识 Python

## 1. Python 概述

### 1.1 Python 的起源

![document_image_rId11.png](../../../assets/posts/python/document_image_rId11.png)

Python 的作者 Guido van Rossum 来自荷兰（国内爱称：龟叔），拥有数学与计算机背景，他发现用： C、Fortran 等语言写程序太费劲，而 Shell 虽然轻松，但功能却很有限。

1989 年圣诞节，龟叔开始动手编写一种既能像 C 那样全面操控系统，又能像 Shell 一样好上手的解释器，并以他喜爱的喜剧《Monty Python’s Flying Circus》为灵感，命名为“Python”。

Python 的设计哲学是“优雅、明确、简单”，Python 提倡：最好只有一种方法来做一件事，它的第一个公开版本于 1991 年问世，如今已成为全球最受欢迎的编程语言之一。

### 1.2 Python 的特点

**Python 的优点：**

![document_image_rId12.png](../../../assets/posts/python/document_image_rId12.png)

**Python 的缺点：**

![document_image_rId13.png](../../../assets/posts/python/document_image_rId13.png)

### 1.3 为何 AI 领域广泛使用 Python ？

主要原因是 Python 具备如下的特点：

1. 简洁直观的开发体验。

2. 丰富强大的框架生态。

3. 与底层语言高效协作。

4. 社区活跃且人才充足。

5. 业内大厂 + 主流推动。

### 1.4 Python 的版本

- 1991年：Python 0.9.0发布。

- 1994年：Python 1.0正式发布（进入正式版阶段）。

- 2000年：Python 2.0发布。

- 2008年：**Python 3.0发布，与Python 2不兼容。**

- 2010年：Python 2.7发布，作为Python 2.x的最后主版本，被广泛使用多年。

......

- 2020年：Python 2官方停止维护，同时Python 3.9发布。

- 2021年：Python 3.10发布。

- 2022年：Python 3.11发布，平均性能提升10%-60%。

- 2023年：Python 3.12发布，进一步优化性能和类型提示。

- 2024年：Python 3.13发布。

- 2025年：持续迭代。

## 2. 搭建 Python 开发环境

📢本小节涉及很多设置和操作，建议各位参考视频，来完成配置。

### 2.1 安装 Python 解释器

1️⃣ 进入官网，点击 Downloads，选择对应的操作系统。

![document_image_rId14.png](../../../assets/posts/python/document_image_rId14.png)

2️⃣ 选择版本，点击链接下载，我们这里的版本是 3.13.4。

![document_image_rId15.png](../../../assets/posts/python/document_image_rId15.png)

3️⃣ 双击下载好的文件，开始安装（强烈建议以管理员身份运行）。

![document_image_rId16.png](../../../assets/posts/python/document_image_rId16.png)

![document_image_rId17.png](../../../assets/posts/python/document_image_rId17.png)

4️⃣ 保持默认，点击 Next。

![document_image_rId18.png](../../../assets/posts/python/document_image_rId18.png)

5️⃣ 修改安装路径，其他保持默认，点击 Install 开始安装。

![document_image_rId19.png](../../../assets/posts/python/document_image_rId19.png)

6️⃣ 禁用系统路径长度限制

页面上有一项 【Disable path length limit】（解除 Windows 260 字符路径长度限制），点击它并确认，可以避免以后 **pip 安装包时出现 “路径过长” 的报错**。建议点击解除。

![document_image_rId20.png](../../../assets/posts/python/document_image_rId20.png)

7️⃣ 检查是否安装成功，同时按下 Win 键和 R ，输入 cmd ，点击确定，进入命令提示符。

![document_image_rId21.png](../../../assets/posts/python/document_image_rId21.png)

8️⃣ 输入 python --version 或 python -V，若能打印出 Python 版本，则表示安装成功。

![document_image_rId22.png](../../../assets/posts/python/document_image_rId22.png)

### 2.2 一个简单的打印效果

1. 在终端中输入 `python` 并回车

![document_image_rId23.png](../../../assets/posts/python/document_image_rId23.png)

2. 随后输入 `print(100)`，随后回车，终端中呈现 `100`

![document_image_rId24.png](../../../assets/posts/python/document_image_rId24%201.png)

**📋备注：** 作为初学者，各位暂时不用纠结上述代码的含义，先跟着操作就可以，后面会仔细讲解。

### 2.3 安装 PyCharm

集成开发环境（简称：IDE；英文名：Integrated Development Environment ）是用于提供程序开发环境的应用程序，一般包括代码编辑器、编译器、调试器和图形用户界面等工具。集成了代码编写功能、分析功能、编译功能、调试功能等多种功能，本课程中 Python 的 IDE 我们使用主流的工具： PyCharm。

PyCharm 官方地址：[https://www.jetbrains.com/pycharm/download](https://www.jetbrains.com/pycharm/download)

**具体安装步骤如下：**

1️⃣ 进入官网，点击左下角 Download 下载 PyCharm 安装包（此处下载的是完整版安装包）。

![document_image_rId26.png](../../../assets/posts/python/document_image_rId26.png)

**📋备注：** Pycharm 已经没有专业版了，现在的叫：完整版（也叫：统一版），完整版中包含：付费功能+ 免费功能，付费功能可以免费试用 30 天，到期不付费的话，软件依然可以打开，并且免费的功能也都能正常使用，所以此处推荐各位下载完整版。如果不想使用完整版，也可以下载社区版，具体下载方式，请参考视频教程。

2️⃣ 以管理员身份运行安装包文件，点击下一步进行安装

![document_image_rId27.png](../../../assets/posts/python/document_image_rId27.png)

3️⃣ 修改安装目录，点击下一步。

![document_image_rId28.png](../../../assets/posts/python/document_image_rId28.png)

4️⃣ 勾选对应的安装选项，之后点击下一步。

![document_image_rId29.png](../../../assets/posts/python/document_image_rId29.png)

5️⃣ 点击安装。

![document_image_rId30.png](../../../assets/posts/python/document_image_rId30.png)

6️⃣ 安装完成。

![document_image_rId31.png](../../../assets/posts/python/document_image_rId31.png)

### 2.4 设置 PyCharm

#### 2.4.1 设置中文UI

初次运行会弹出语言选择框，选择中文语言包即可

![document_image_rId32.png](../../../assets/posts/python/document_image_rId32.png)

提示是否共享数据，若共享就会将部分使用数据发送给 Jetbrains公司优化产品，我这里**选择不共享。**

![document_image_rId33.png](../../../assets/posts/python/document_image_rId33.png)

#### 2.4.2 创建项目

1️⃣ 点击新建项目

![document_image_rId34.png](../../../assets/posts/python/document_image_rId34.png)

2️⃣ 设置项目名称，项目路径，解释器类型，Python版本。

**📢注意**：不同的 pycharm 版本，这里看到的界面可能会略有不同。

![document_image_rId35.png](../../../assets/posts/python/document_image_rId35.png)

3️⃣ 一个 Python 项目创建成功。

![document_image_rId36.png](../../../assets/posts/python/document_image_rId36.png)

4️⃣ 若出现如下提示，点击【排除文件夹】即可

![document_image_rId37.png](../../../assets/posts/python/document_image_rId37.png)

#### 2.4.3 字体设置

1️⃣ 参考下图调整编辑器字体

![document_image_rId38.png](../../../assets/posts/python/document_image_rId38.png)

2️⃣ 若出现如下提示，则表示当前字体遵循主题设置，需要点击蓝色文字，跳转到配色方案中进行调整。

![document_image_rId39.png](../../../assets/posts/python/document_image_rId39.png)

![document_image_rId40.png](../../../assets/posts/python/document_image_rId40.png)

#### 2.4.4 主题设置

1️⃣ 打开设置面板。

![document_image_rId41.png](../../../assets/posts/python/document_image_rId41.png)

2️⃣ 依次选择：外观 → 主题。

![document_image_rId42.png](../../../assets/posts/python/document_image_rId42.png)

3️⃣ 滑动到最后，点击获取更多主题，可以从主题商店中安装新主题。

![document_image_rId43.png](../../../assets/posts/python/document_image_rId43.png)

![document_image_rId44.png](../../../assets/posts/python/document_image_rId44.png)

#### 2.4.5 默认快捷键

PyCharm 中常用的默认快捷键如下：

|     **快捷键**     |          **对应操作**          |
| :----------------: | :----------------------------: |
|    **Ctrl + /**    |      行注释（可选中多行）      |
| **Ctrl + Alt + L** |           代码格式化           |
|    **Ctrl + C**    |  复制当前行 / 复制选定的代码   |
|    **Ctrl + D**    |  重复当前行 / 重复选定的代码   |
|    **Ctrl + Z**    |              撤销              |
|    **Ctrl + Y**    |   删除当前行 / 反撤销(重做)    |
|    **Ctrl + X**    |  复制当前行 / 剪切选定的代码   |
| **Shift + Enter**  | 换行（光标不在结尾处也可换行） |

#### 2.4.6 自定义快捷键

除了默认的快捷键，我们还可以配置自己喜欢的快捷键，例如：我们可以设置ctrl+ 鼠标滚轮，来快速调整字体大小，具体设置步骤如下：

1️⃣ 按照图示方式，找到对应设置：

![document_image_rId45.png](../../../assets/posts/python/document_image_rId45.png)

2️⃣ 选择：添加鼠标快捷方式

![document_image_rId46.png](../../../assets/posts/python/document_image_rId46.png)

3️⃣ 弹出如下窗口后，按住ctrl键的同时，将鼠标滚轮向下滚动（当然向上也可以，根据个人习惯来）

![document_image_rId47.png](../../../assets/posts/python/document_image_rId47.png)

4️⃣ 随后窗口中会自动识别当前按下的按键和鼠标动作，随后点击确定即可。

![document_image_rId48.png](../../../assets/posts/python/document_image_rId48.png)

5️⃣ 再以同样的方式，设置让字体变大的快捷键

![document_image_rId49.png](../../../assets/posts/python/document_image_rId49.png)

**📋备注：** 大家可以根据自己的喜好，设置其他功能的快捷键，具体设置方式和注意点，请看视频教程。

## 3. 运行 Python 程序的几种方式总结

运行 Python 程序，有常见的以下三种方式：

- 第一种方式：命令行（终端）模式

- 第二种方式：脚本模式

- 第三种方式：集成开发环境（IDE）模式

备注：第三种方式，其实是第二种方式的图形化操作，本质上算是一种模式。

### 3.1 命令行模式

1. 同时按下 Win 键和 R ，随后输入cmd ，打开终端（命令行）。

2. 在终端（命令行）中输入python，进入 Python 交互模式。

3. 输入print(100)，按下回车，控制台会打印：100。

![document_image_rId24.png](../../../assets/posts/python/document_image_rId24.png)

### 3.2 脚本模式

1. 在桌面上新建一个code文件夹，随后新建一个文本档，将其重命名为test.py

![document_image_rId51.png](../../../assets/posts/python/document_image_rId51.png)

![document_image_rId52.png](../../../assets/posts/python/document_image_rId52.png)

2. 使用记事本打开test.py，在其中写好代码并保存。

![document_image_rId53.png](../../../assets/posts/python/document_image_rId53.png)

3. 找到test.py所在的文件夹

![document_image_rId54.png](../../../assets/posts/python/document_image_rId54.png)

4. 在资源管理器上方输入cmd并回车，就会打开命令提示符并进入当前路径。

![document_image_rId55.png](../../../assets/posts/python/document_image_rId55.png)

![document_image_rId56.png](../../../assets/posts/python/document_image_rId56.png)

5. 在命令提示符中输入python test.py执行程序，就会看到打印的内容。

![document_image_rId57.png](../../../assets/posts/python/document_image_rId57.png)

### 3.3 IDE模式

1. 鼠标右键工程文件夹，选择新建 python 文件。

![document_image_rId58.png](../../../assets/posts/python/document_image_rId58.png)

2. 输入文件名，确认后按下回车

![document_image_rId59.png](../../../assets/posts/python/document_image_rId59.png)

3. 输入print(100)，随后在文件空白处点击鼠标右键，选择：运行test。

![document_image_rId60.png](../../../assets/posts/python/document_image_rId60.png)

import { defineConfig } from 'vitepress';
import { parseTime } from '../src/utils/common';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "代码随想录",
  description: "个人在线编程学习笔记",
  srcDir: 'src',
  base: '/', // 部署站点的基础路径，默认值为根目录 '/',如果打算将站点部署到 https://foo.github.io/bar/，则将此值改为 '/bar/'。
  head: [
    ['link', { rel: 'icon', href: '/logo/logo-mini.svg' }],
  ],
  lastUpdated: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo/logo-mini.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '后端', link: '/notes/backend/java/' },
      { text: '前端', link: '/notes/frontend/html/' },
      { text: '开发工具', link: '/notes/dev-tools/vscode/vscode-live-server-lan-access.md' },
      { text: '工程化', link: '/notes/engineering/git/git-01-overview.md' },
      { text: '运维', link: '/notes/dev-ops/linux/linux-01-overview.md' },
      // {
      //   text: '示例',
      //   link: '/notes/example/markdown-examples'
      // }
    ],
    sidebar: {
      '/notes/backend/': [
        {
          text: 'Java基础',
          items: [
            {
              text: 'Java抽象类',
              link: '/notes/backend/java/java-abstract-class.md'
            }
          ]
        },
        {
          text: 'Python基础',
          items: [
            {
              text: '第一章：必备基础知识',
              link: '/notes/backend/python/python-01-computer-fundamentals.md'
            },
            {
              text: '第二章：初识Python',
              link: '/notes/backend/python/python-02-getting-started-with-python.md'
            },
            {
              text: '第三章：Python核心基础',
              link: '/notes/backend/python/python-03-python-core-basics.md'
            },
            {
              text: '第四章：Python流程控制语句',
              link: '/notes/backend/python/python-04-flow-control.md'
            },
            {
              text: '第五章：Python函数',
              link: '/notes/backend/python/python-05-functions.md'
            },
            {
              text: '第六章：数据容器',
              link: '/notes/backend/python/python-06-data-containers.md'
            },
            {
              text: '第七章：面向对象',
              link: '/notes/backend/python/python-07-object-oriented-programming.md'
            },
            {
              text: '第八章：函数进阶',
              link: '/notes/backend/python/python-08-advanced-functions.md'
            }
          ]
        },
      ],
      '/notes/frontend/': [
        { text: 'HTML', link: '/notes/frontend/html/' },
        { text: 'CSS', link: '/notes/frontend/css/' },
        {
          text: 'JavaScript',
          items: [
            {
              text: 'Array.prototype.at()方法详解',
              link: '/notes/frontend/js/js-array-at.md'
            }
          ]
        },
        {
          text: 'TypeScript',
          items: [
            {
              text: '第一章：快速入门',
              link: '/notes/frontend/ts/ts-01-quick-start.md'
            },
            {
              text: '第二章：面向对象编程',
              link: '/notes/frontend/ts/ts-02-oop.md'
            },
            {
              text: '第三章：高级特性',
              link: '/notes/frontend/ts/ts-03-advanced.md'
            },
            {
              text: '第四章：常见问题',
              link: '/notes/frontend/ts/ts-04-faq.md'
            },
            {
              text: 'declare关键字',
              link: '/notes/frontend/ts/ts-declare.md'
            }
          ]
        },
        {
          text: 'Vue',
          items: [
            {
              text: 'Vue性能优化',
              link: '/notes/frontend/vue/vue-performance-optimization.md'
            }
          ]
        },
        {
          text: 'uni-app',
          items: [
            {
              text: 'uni-app页面标签与H5标签对应',
              link: '/notes/frontend/uni-app/uni-app-html-tag-mapping.md'
            },
            {
              text: 'rpx与px单位区别',
              link: '/notes/frontend/uni-app/uni-app-rpx-vs-px-units.md'
            },
            {
              text: 'ADB无线真机调试',
              link: '/notes/frontend/uni-app/uni-app-adb-wireless-debug.md'
            }
          ]
        }
      ],
      '/notes/dev-tools/': [
        {
          text: 'VsCode',
          items: [
            {
              text: 'LiveServer设置局域网访问',
              link: '/notes/dev-tools/vscode/vscode-live-server-lan-access.md'
            }
          ]
        }
      ],
      '/notes/engineering/': [
        {
          text: 'Git',
          items: [
            {
              text: '第一章：Git概述',
              link: '/notes/engineering/git/git-01-overview.md'
            },
            {
              text: '第二章：Git安装与配置',
              link: '/notes/engineering/git/git-02-install.md'
            },
            {
              text: '第三章：Git常用命令',
              link: '/notes/engineering/git/git-03-command.md'
            },
            {
              text: '第四章：Git分支管理',
              link: '/notes/engineering/git/git-04-branch.md'
            },
            {
              text: '第五章：Git团队协作机制',
              link: '/notes/engineering/git/git-05-team.md'
            },
            {
              text: '第六章：Github操作',
              link: '/notes/engineering/git/git-06-github.md'
            },
            {
              text: '第七章：IDEA集成 Git',
              link: '/notes/engineering/git/git-07-idea.md'
            },
            {
              text: '第八章：IDEA集成Github',
              link: '/notes/engineering/git/git-08-idea-github.md'
            },
            {
              text: '第九章：Gitee操作',
              link: '/notes/engineering/git/git-09-gitee.md'
            },
            {
              text: '第十章：GitLab操作',
              link: '/notes/engineering/git/git-10-gitlab.md'
            },
            {
              text: 'Git分支工作流指南',
              link: '/notes/engineering/git/git-branch-workflow-guide.md'
            },
            {
              text: 'Git跨功能分支修复Bug指南',
              link: '/notes/engineering/git/git-cross-feature-bugfix-guide.md'
            }
          ]
        },
        {
          text: 'Maven',
          items: [
            {
              text: 'Maven多模块版本号管理',
              link: '/notes/engineering/maven/maven-multi-module-version-management.md'
            },
            {
              text: 'Maven多模块中build全局配置',
              link: '/notes/engineering/maven/maven-multi-module-build-global-config.md'
            },
            {
              text: 'Maven插件repackage配置',
              link: '/notes/engineering/maven/maven-plugin-repackage-config.md'
            },
            {
              text: 'Maven安装本地jar包',
              link: '/notes/engineering/maven/maven-local-jar-install.md'
            }
          ]
        }
      ],
      '/notes/dev-ops/': [
        {
          text: 'Linux',
          collapsed: true,
          items: [
            {
              text: '第一章：Linux入门',
              link: '/notes/dev-ops/linux/linux-01-overview.md'
            },
            {
              text: '第二章：VM 与 Linux 的安装',
              link: '/notes/dev-ops/linux/linux-02-linux-and-vm-install.md'
            },
            {
              text: '第三章：Linux文件与目录结构',
              link: '/notes/dev-ops/linux/linux-03-file-and-directory.md'
            },
            {
              text: '第四章：VI/VIM 编辑器',
              link: '/notes/dev-ops/linux/linux-04-vim.md'
            },
            {
              text: '第五章：网络配置',
              link: '/notes/dev-ops/linux/linux-05-network-config.md'
            },
            {
              text: '第六章：系统管理',
              link: '/notes/dev-ops/linux/linux-06-system-management.md'
            },
            {
              text: '第七章：常用基本命令',
              link: '/notes/dev-ops/linux/linux-07-common-command.md'
            },
            {
              text: '第八章：软件包管理',
              link: '/notes/dev-ops/linux/linux-08-software-package.md'
            },
            {
              text: '第九章：克隆虚拟机',
              link: '/notes/dev-ops/linux/linux-09-clone-vm.md'
            },
            {
              text: '第十章：常见错误及解决方案',
              link: '/notes/dev-ops/linux/linux-10-common-error.md'
            },
            {
              text: '第十一章：企业真实面试题',
              link: '/notes/dev-ops/linux/linux-11-interview-questions.md'
            },
            {
              text: '第十二章：shell概述',
              link: '/notes/dev-ops/linux/linux-12-shell-overview.md'
            },
            {
              text: '第十三章：shell脚本入门',
              link: '/notes/dev-ops/linux/linux-13-shell-script.md'
            },
            {
              text: '第十四章：变量',
              link: '/notes/dev-ops/linux/linux-14-shell-variable.md'
            },
            {
              text: '第十五章：运算符',
              link: '/notes/dev-ops/linux/linux-15-shell-operator.md'
            },
            {
              text: '第十六章：条件判断',
              link: '/notes/dev-ops/linux/linux-16-shell-condition.md'
            },
            {
              text: '第十七章：流程控制',
              link: '/notes/dev-ops/linux/linux-17-shell-flow-control.md'
            },
            {
              text: '第十八章：read读取控制台输入',
              link: '/notes/dev-ops/linux/linux-18-shell-read.md'
            },
            {
              text: '第十九章：函数',
              link: '/notes/dev-ops/linux/linux-19-shell-function.md'
            },
            {
              text: '第二十章：正则表达式',
              link: '/notes/dev-ops/linux/linux-20-shell-regex.md'
            },
            {
              text: '第二十一章：文本处理工具',
              link: '/notes/dev-ops/linux/linux-21-shell-text-processing.md'
            },
            {
              text: '第二十二章：综合应用案例',
              link: '/notes/dev-ops/linux/linux-22-shell-case.md'
            },
            {
              text: 'clear_watch日志清理工具',
              link: '/notes/dev-ops/linux/linux-sh-clear-watch.md'
            }
          ]
        },
        {
          text: 'Nginx',
          collapsed: true,
          items: [
            {
              text: '第一章：Nginx简介',
              link: '/notes/dev-ops/nginx/nginx-01-overview.md'
            },
            {
              text: '第二章：Nginx安装',
              link: '/notes/dev-ops/nginx/nginx-02-install.md'
            },
            {
              text: '第三章：Nginx常用命令',
              link: '/notes/dev-ops/nginx/nginx-03-common-command.md'
            },
            {
              text: '第四章：Nginx配置文件',
              link: '/notes/dev-ops/nginx/nginx-04-config.md'
            },
            {
              text: '第五章：Nginx反向代理',
              link: '/notes/dev-ops/nginx/nginx-05-reverse-proxy.md'
            },
            {
              text: '第六章：Nginx负载均衡',
              link: '/notes/dev-ops/nginx/nginx-06-load-balancing.md'
            },
            {
              text: '第七章：Nginx动静分离',
              link: '/notes/dev-ops/nginx/nginx-07-separation.md'
            },
            {
              text: '第八章：Nginx高可用集群',
              link: '/notes/dev-ops/nginx/nginx-08-high-availability.md'
            },
            {
              text: '第九章：Nginx原理',
              link: '/notes/dev-ops/nginx/nginx-09-principle.md'
            }
          ]
        },
      ],
      // '/notes/example/': [
      //   { text: 'Markdown示例', link: '/notes/example/markdown-examples' },
      //   { text: 'Api示例', link: '/notes/example/api-examples' },
      // ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wk-cloud' },
      {
        icon: {
          svg: '<svg t="1790156214931" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3429" width="128" height="128"><path d="M494.198154 0c262.144 0 474.505846 212.361846 474.505846 474.505846s-212.361846 474.505846-474.505846 474.505846S19.692308 736.649846 19.692308 474.505846 232.054154 0 494.198154 0z m107.283692 437.563077c-0.315077-0.590769-0.472615-1.181538-0.787692-1.732923l-0.196923-0.393846a39.384615 39.384615 0 1 0-70.104616 35.84 67.741538 67.741538 0 0 1-14.020923 75.106461l-105.747692 105.944616a67.347692 67.347692 0 0 1-95.192615 0 67.347692 67.347692 0 0 1 0-95.153231l39.384615-39.424-0.275692-0.275692a39.384615 39.384615 0 1 0-54.784-56.280616l-0.118154-0.078769-40.172308 40.172308a146.116923 146.116923 0 0 0 0 206.76923 146.116923 146.116923 0 0 0 206.729846 0l106.06277-106.062769a146.195692 146.195692 0 0 0 29.223384-164.430769zM740.430769 235.835077a146.116923 146.116923 0 0 0-206.769231 0L427.677538 341.858462a146.235077 146.235077 0 0 0-29.341538 164.312615c0.275692 0.590769 0.472615 1.181538 0.787692 1.732923 0.078769 0.078769 0.078769 0.196923 0.157539 0.393846a39.384615 39.384615 0 1 0 70.104615-35.84 67.741538 67.741538 0 0 1 14.060308-75.145846l105.865846-105.865846a67.347692 67.347692 0 0 1 95.192615 0 67.347692 67.347692 0 0 1 0 95.192615l-39.424 39.424 0.275693 0.315077a39.384615 39.384615 0 1 0 54.823384 56.241231l0.07877 0.078769 40.172307-40.172308a146.313846 146.313846 0 0 0 0-206.76923z" fill="#666666" p-id="3430"></path></svg>'
        },
        link: 'https://wk-blog.vip',
      },
    ],
    search: {
      provider: 'local'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '切换主题',
    darkModeSwitchTitle: '切换到深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    outline: {
      label: '目录',
      level: [1, 6]
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: `Copyright © ${parseTime('2026-08-28', '{y}')}-${parseTime(new Date(), '{y}')} wk`
    },
    lastUpdated: {
      text: '最后更新时间',
    },
    returnToTopLabel: '回到顶部',
  },
  markdown: {
    lineNumbers: true
  }
})

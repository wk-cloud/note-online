# 第 9 章 错误与异常

## 1. 错误与异常

**错误**：代码本身有语法错误，解释器无法执行代码。———— **无法**通过异常处理机制解决。

age = 18
if age >= 18
print('成年人')

---

**异常：**代码在语法上没问题，但执行过程中出现了问题。———— **可以**通过异常处理机制解决。

# 1.ZeroDivisionError：当除数为 0 时触发。

num1 = 100
num2 = 0
result = num1 / num2

# 2.TypeError：当操作的数据类型不正确或不兼容时触发。

result = '10' + 5

# 3.AttributeError: 当对象没有指定的属性或方法时触发。

# 演示1

class Person:
def **init**(self, name, age):
self.name = name
self.age = age

p1 = Person('张三', 18)
print(p1.name)
print(p1.age)
print(p1.gender)

# 演示2

nums = [10, 20, 30]
nums.add(40)

# 4.IndexError：当索引超出范围（索引越界）时触发。

nums = [10, 20, 30, 40]
print(nums[4])

# 5.NameError：当使用了不存在的变量时触发。

print(school)

# 6.KeyError：当访问字典中不存在的 key 时触发。

person = {'name':'张三', 'age':18}
print(person['gender'])

# 7.ValueError：当值不合法，但类型正确时触发。

int('hello')

---

Python 中异常类的继承关系（层级关系）如下（了解即可）：

官方地址：[https://docs.python.org/zh-cn/3.13/library/exceptions.html#exception-hierarchy](https://docs.python.org/zh-cn/3.13/library/exceptions.html#exception-hierarchy)

其中：BaseException是所有异常类的父类，Exception中包含的是开发中常见的业务异常。

BaseException
├── BaseExceptionGroup
├── GeneratorExit
├── KeyboardInterrupt
├── SystemExit
└── Exception
├── ArithmeticError
│ ├── FloatingPointError
│ ├── OverflowError
│ └── ZeroDivisionError
├── AssertionError
├── AttributeError
├── BufferError
├── EOFError
├── ExceptionGroup [BaseExceptionGroup]
├── ImportError
│ └── ModuleNotFoundError
├── LookupError
│ ├── IndexError
│ └── KeyError
├── MemoryError
├── NameErrorburu
│ └── UnboundLocalError
├── OSError
│ ├── BlockingIOError
│ ├── ChildProcessError
│ ├── ConnectionError
│ │ ├── BrokenPipeError
│ │ ├── ConnectionAbortedError
│ │ ├── ConnectionRefusedError
│ │ └── ConnectionResetError
│ ├── FileExistsError
│ ├── FileNotFoundError
│ ├── InterruptedError
│ ├── IsADirectoryError
│ ├── NotADirectoryError
│ ├── PermissionError
│ ├── ProcessLookupError
│ └── TimeoutError
├── ReferenceError
├── RuntimeError
│ ├── NotImplementedError
│ ├── PythonFinalizationError
│ └── RecursionError
├── StopAsyncIteration
├── StopIteration
├── SyntaxError
│ └── IndentationError
│ └── TabError
├── SystemError
├── TypeError
├── ValueError
│ └── UnicodeError
│ ├── UnicodeDecodeError
│ ├── UnicodeEncodeError
│ └── UnicodeTranslateError
└── Warning
├── BytesWarning
├── DeprecationWarning
├── EncodingWarning
├── FutureWarning
├── ImportWarning
├── PendingDeprecationWarning
├── ResourceWarning
├── RuntimeWarning
├── SyntaxWarning
├── UnicodeWarning
└── UserWarning

---

## 2. 异常处理

### 1️⃣为什么要进行异常处理

- 程序运行过程中出现的异常，如果得不到处理，那程序就会立即崩溃，导致后续代码无法执行。

- 异常处理不是让异常消失，而是将异常捕获到，随后根据异常的具体情况，来执行指定的逻辑。

print('欢迎使用本程序')
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
result = a / b
print(f'{a}除以{b}的结果是：{result}')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 2️⃣异常处理（初级）

核心规则如下：

1. 将可能出现异常的代码放在try中，出现异常后的处理代码写在except中。

2. 如果try中的代码出现异常，那try中的后续代码不会执行，并自动跳转到except中。

3. 如果try中的代码没有异常，那except中的代码就不会执行。

4. 无论是否发生异常，try-except后面的代码都会继续执行。

5. 直接写except捕获到Python中所有的异常 ———— 实际开发中不推荐这样做。

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except:
print('抱歉，程序出现了异常！')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 3️⃣捕获指定的类型的异常

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except ZeroDivisionError:
print('程序异常：0不能作为除数！')
except ValueError:
print('程序异常：您输入的必须是数字！')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 4️⃣验证异常类之间的继承关系

print(issubclass(ZeroDivisionError, ArithmeticError))
print(issubclass(ZeroDivisionError, Exception))
print(issubclass(ValueError, Exception))
print(issubclass(KeyboardInterrupt, Exception))
print(issubclass(KeyboardInterrupt, BaseException))

---

### ️5️⃣多个 except

多个except从上往下匹配，匹配成功后不再向下匹配。

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
print(x)
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except ZeroDivisionError:
print('程序异常：0不能作为除数！')
except ValueError:
print('程序异常：您输入的必须是数字！')
except Exception:
print('程序异常!')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 6️⃣获取异常的具体信息

备注：通过e变量，可以获取异常相关的信息，也可以借助traceback去格式化异常信息。

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
print(x)
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except ZeroDivisionError:
print('程序异常：0不能作为除数！')
except ValueError:
print('程序异常：您输入的必须是数字！')
except Exception as e:
print(f'⚠程序异常，异常信息：{e}')
print(f'⚠程序异常，异常类型：{type(e)}')
print(f'⚠程序异常，异常参数：{e.args}')
print(f'⚠程序异常，异常的文件：{e.**traceback**.tb_frame.f_code.co_filename}')
print(f'⚠程序异常，异常的具体行数：{e.**traceback**.tb_lineno}') # 通过 traceback 来回溯异常 # import traceback # print(traceback.format_exc())
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 7️⃣一个 except 捕获不同的异常

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
print(x)
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except (ZeroDivisionError, ValueError, Exception) as e:
if isinstance(e, ZeroDivisionError):
print('程序异常：0不能作为除数！')
elif isinstance(e, ValueError):
print('程序异常：您输入的必须是数字！')
else:
print(f'程序异常：{e}')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

### 8️⃣完整写法

1. try：尝试去做可能会出现异常的事情。

2. except：出现异常时的处理（出现异常时怎么补救）。

3. else：如果一切顺利（没有异常出现）要做的事。

4. finall：无论有没有异常，都要做的事。

print('欢迎使用本程序')
try:
a = int(input('请输入第一个数：'))
b = int(input('请输入第二个数：'))
result = a / b
print(f'{a}除以{b}的结果是：{result}')
except (ZeroDivisionError, ValueError, Exception) as e:
if isinstance(e, ZeroDivisionError):
print('程序异常：0不能作为除数！')
elif isinstance(e, ValueError):
print('程序异常：您输入的必须是数字！')
else:
print(f'程序异常：{e}')
else:
print('挺好的，try中的代码没有任何异常！')
finally:
print('无论有没有异常，我的计算都结束了！')
print('**\*\*\***我是后续的其它逻辑1**\*\*\***')
print('**\*\*\***我是后续的其它逻辑2**\*\*\***')

---

## 3. 手动抛出异常

当程序遇到不符合预期情况时，可以使用raise语句手动触发（抛出）异常。

print('欢迎使用年龄判断系统')
try:
age = int(input('请输入你的年龄：'))
if 18 <= age <= 120:
print('成年')
elif 0 <= age < 18:
print('未成年')
else: # print('输入的年龄有误！（年龄应该为0~120的整数）')
raise ValueError('年龄应该为0~120的整数')
except Exception as e:
print(f'程序异常：{e}')

---

## 4. 异常的传递机制

1. 如果异常没有被当前代码块所捕获处理，那该异常就会沿着调用链，逐层传递给其调用者。

2. 如果所有调用者，都没有捕获该异常，那最终程序将因【未处理异常】而意外终止。

def test1():
print('**\*\***test1开始**\*\***')
result = '100' + 100
print('**\*\***test1结束**\*\***')

def test2():
print('**\*\***test2开始**\*\***')
try:
test1()
except Exception as e:
print(f'程序异常：{e}')
print('**\*\***test2结束**\*\***')

def test3():
print('**\*\***test3开始**\*\***')
test2()
print('**\*\***test3结束**\*\***')

test3()

---

执行以上代码，控制最终会输出

**\*\***test3开始**\*\***
**\*\***test2开始**\*\***
**\*\***test1开始**\*\***
程序异常：can only concatenate str (not "int") to str
**\*\***test2结束**\*\***
**\*\***test3结束**\*\***

---

## 5. 自定义异常类

1. 由开发人员自己定义一个异常类，用来表示代码中“更具体、更有业务含义”的异常。

2. 具体规则：定义一个类（类名通常以Error结尾），继承Exception类或它的子类。

class SchoolNameError(Exception):
def **init**(self, msg):
super().**init**('【校名异常】' + msg)

def check_school_name(name):
if len(name) > 10:
raise SchoolNameError('学校名过长')
else:
print('学校名是合法的')

try:
check_school_name('atguiguuuuuuuuuuuuuuu')
except SchoolNameError as e:
print(f'程序异常：{e}')

---

# 第 10 章 模块与包

## 1. 模块

### 1.1. 概述

- 在 Python 中，一个.py文件就是一个模块（Module）。

- 模块中可以包含：变量、函数、类、等很多内容。

- 通常把能够实现某一特定功能的代码，集中放在一个模块中（模块就类似于一个工具箱）。

- 模块可以提高代码的可维护性 与 可复用性，还可以避免命名冲突。

### 1.2. 模块的分类

Python 中的模块分为三类，分别是：标准库模块、自定义模块、第三方模块。

### 1.3. 创建模块

模块命名注意点：

1. 要符合标识符命名规则

2. 模块名（.py文件名）区分大小写

3. 不要与标准库模块同名（一旦同名，Python会优先引入标准库模块）

创建如下文件：

├── order.py # 订单模块
└── pay.py # 支付模块

---

order模块中包含：创建订单、关闭订单，相关的功能函。

# 订单最大金额

max_order_amount = 1000000

# 创建订单

def create_order():
print('订单创建成功！')

# 关闭订单

def cancel_order():
print('订单关闭成功！')

# 提示函数

def show_info():
print('我是来自【订单】模块的提示！')

---

pay模块中包含：微信支付、支付宝支付，等相关功能。

# 支付超时时间

timeout = 1800

# 微信支付

def wechat_pay():
print('我是微信支付！')

# 支付宝支付

def ali_pay():
print('我是支付宝支付！')

# 提示函数

def show_info():
print('我是来自【支付】模块的提示！')

---

### 1.4. 导入模块

#### 1️⃣import 模块名

如下写法，会导入order模块，和pay模块的全部内容，又叫**全部导入，**是最简单的导入方式 。

import order
import pay

print(order.max_order_amount)
order.create_order()
order.cancel_order()
order.show_info()

print('_' _ 10)

print(pay.timeout)
pay.wechat_pay()
pay.ali_pay()
pay.show_info()

---

**注意：**

1. Python 中导入模块的时，会执行对应模块中的代码。

2. 模块只加载一次，后续再次导入，直接复用缓存。

#### 2️⃣import 模块名 as 别名

import order as dd
import pay as zf

print(dd.max_order_amount)
dd.create_order()
dd.cancel_order()
dd.show_info()

print('_' _ 10)

print(zf.timeout)
zf.wechat_pay()
zf.ali_pay()
zf.show_info()

---

#### 3️⃣from 模块名 import 具体内容1, 具体内容2, ......

from order import max_order_amount, show_info
from pay import wechat_pay, ali_pay

print(max_order_amount)
show_info()
wechat_pay()
ali_pay()

---

#### 4️⃣from 模块名 import 具体内容 as 别名

from order import max_order_amount as max_amt, show_info as show1
from pay import timeout as tm, show_info as show2

print(max_amt)
print(tm)
show1()
show2()

---

#### 5️⃣from 模块名 import \*

from order import _
from pay import _

max_order_amount = 10

print(max_order_amount)
create_order()
cancel_order()
show_info()

print(timeout)
wechat_pay()
ali_pay()
show_info()

---

### 1.5. **all** 与 **name**

关于**all**：

- 在 Python 模块中，可通过 **all** 来控制from 模块 import \*能导入哪些内容。

- **all** 的值可以是：列表、元组。

关于**name**:

- **name**是每个 Python 模块（.py文件）都拥有的一个内置变量。

- 它的具体值取决于模块的运行方式：

(1). 作为主程序直接运行，**name** 的值是 **main**

(2). 作为模块被导入到其他程序中运行，**name**的模块的文件名（不带.py）。

### 1.6. 标准库模块

1. Python 中的模块分为三类，分别是：标准库模块、自定义模块、第三方模块。

2. 标准库模块：随着 Python 一起安装在我们电脑上的那些模块。

3. 有一些标准库模块是用C语言实现的，这些用C语言实现的模块，又称：【内置模块】。

标准库模块保存在Python安装目录中的Lib文件夹中，但内置模块无法在Lib中看到。

import copy # 拷贝对象（浅拷贝、深拷贝）
import os # 操作系统相关操作（文件、文件夹、路径系统层面的操作）
import random # 随机数相关（生成随机数、随机选择、洗牌）

# 上面的copy、os、random是标准库模块中的【非内置模块】，可以通过**file**查看文件位置

# print(copy.**file**)

# print(os.**file**)

# print(random.**file**)

# 如下的这些模块，属于内置模块（无法看到具体实现，也没有**file**属性）

import time # 时间相关操作（获取时间、延时、格式化时间等。）
import math # 数学相关（开平方、取绝对值 等等）
import sys # Python 解释器相关操作

# 创建一个文件夹

os.mkdir('demo')

# 随机选择一个人

names = ['张三', '李四', '王五', '李华']
print(random.choice(names))

# 洗牌

names = ['张三', '李四', '王五', '李华']
random.shuffle(names)
print(names)

# 休眠

time.sleep(2)
print('ok')

# 获取当前时间

print(time.strftime('%H:%M:%S'))
print(time.strftime('%p %I:%M:%S'))

# 开平方

print(math.sqrt(4))

# 取绝对值

print(math.fabs(-11.2))

# 获取Python解释器的版本

print(sys.version)

---

## 2. 包

### 2.1. 概述

- 包是一种组织模块的方式，包中可以包含：各种模块、子包、其他资源等。

- 在 Python 中，【包含**init**.py 的文件夹】就是一个包（Package）。

- 我们通常会把【某个特定功能相关的所有模块】放入一个包中。

- 使用包可以进一步提升代码的：可维护性、可复用性，便于管理大型项目。

### 2.2. 包与模块的关系

- 一个模块就是一个.py文件 ，包是用来“管理模块”的目录(文件夹)。

- 一个包中可以有多个模块，也可以有多个子包。

### 2.3. 包的分类

Python 中的包分为三类，分别是：标准库包、自定义包、第三方包。

### 2.4. 创建包

包命名注意点：

1. 要符合标识符命名规范。

2. 包名区分大小写（建议全部使用小写字母）

3. 不要与标准库包同名。

创建如下文件结构，由于trade文件中包含了**init**.py文件，所以trade就可以称之为『包』。

└── trade/
├── **init**.py
├── order.py
└── pay.py

---

各文件内容如下：

# 该文件暂时留白，不编写任何代码，后面会对该文件详细讲解

---

# 订单最大金额

max_order_amount = 1000000

# 创建订单

def create_order():
print('订单创建成功！')

# 关闭订单

def cancel_order():
print('订单关闭成功！')

# 提示函数

def show_info():
print('我是来自【订单】模块的提示！')

---

# 支付超时时间

timeout = 1800

# 微信支付

def wechat_pay():
print('我是微信支付！')

# 支付宝支付

def ali_pay():
print('我是支付宝支付！')

# 提示函数

def show_info():
print('我是来自【支付】模块的提示！')

---

### 2.5. 导入包

#### 1️⃣import 包名.模块名

import trade.order
import trade.pay

trade.order.create_order()
trade.pay.wechat_pay()

---

#### 2️⃣import 包名.模块名 as 别名

import trade.order as dd
import trade.pay as zf

dd.create_order()
zf.wechat_pay()

---

#### 3️⃣from 包名.模块名 import 具体内容1

from trade.order import max_order_amount, create_order
from trade.pay import timeout, wechat_pay

print(max_order_amount)
print(timeout)
create_order()
wechat_pay()

---

#### 4️⃣from 包名.模块名 import 具体内容 as 别名

from trade.order import max_order_amount as max_amt, create_order
from trade.pay import timeout, wechat_pay as w_pay

print(max_amt)
print(timeout)
create_order()
w_pay()

---

#### 5️⃣from 包名.模块名 import \*

from trade.order import _
from trade.pay import _

# print(max_order_amount)

create_order()
cancel_order()
show_info()

print(timeout)
wechat_pay()
ali_pay()
show_info()

---

#### 6️⃣from 包名 import 模块名

from trade import order, pay

order.create_order()
pay.wechat_pay()

---

#### 7️⃣from 包名 import 模块名 as 别名

from trade import order as dd, pay as p

dd.create_order()
p.wechat_pay()

---

#### ⭐关于 **init**.py 文件

1. **init**.py 是包的初始化文件，在包被导入时，**init**.py 会被自动调用

2. **init**.py 中可以编写一些包的初始化逻辑

3. **init**.py 中所定义的内容，会被 from 包名 import \* 形式全部引入

4. **init**.py 中也可以使用 **all** 来控制包中的哪些模块可以被from 包名 import \*引入

#### 8️⃣from 包名 import \*

from trade import \*

# print(a)

# print(b)

print(order.max_order_amount)
order.create_order()
print(pay.timeout)
pay.wechat_pay()

---

#### 9️⃣import 包名

注意：想通过import 包名形式进行引入，就必须在**init**.py中定义好具体的内容

import trade

print(trade.a)
print(trade.b)
trade.order.create_order()
trade.pay.wechat_pay()

---

### 2.6. 引入子包

以上引入方式，都可以用于引入子包，只需要在包名的后面跟上子包名即可，

在trade包中创建一个子包hello，其中包含h1模块：

└── trade/
└── hello/
├── **init**.py
└── h1.py
├── **init**.py
├── order.py
└── pay.py
└── demo.py

---

h1模块内容如下：

def say_hello():
print('你好')

---

例如：

from trade.hello.h1 import say_hello

say_hello()

---

### 2.7. 第三方包

#### 1️⃣概述

- PyPI 是是 Python 官方推荐、官方维护的包发布与分发平台（[https://pypi.org](https://pypi.org/simple/)）

- pip是Python包管理工具，该工具提供了对 Python 包的查找、下载、安装、卸载的功能。

- pip 默认的源是 PyPI，其地址为 ，如果下载比较慢，还可以指定其它的源。

备注：以下网址不推荐在浏览器中访问，正确用法是结合命令去使用（后面有讲解）

1. 清华大学： [https://pypi.tuna.tsinghua.edu.cn/simple](https://pypi.tuna.tsinghua.edu.cn/simple)

2. 阿里云： [https://mirrors.aliyun.com/pypi/simple](https://mirrors.aliyun.com/pypi/simple)

3. 中国科技大学： [https://pypi.mirrors.ustc.edu.cn/simple](https://pypi.mirrors.ustc.edu.cn/simple)

#### 2️⃣pip常用命令

| 命令                                 | 说明                                   |
| ------------------------------------ | -------------------------------------- |
| pip install 包名                     | 安装指定的包。                         |
| pip install -i 镜像地址 包名         | 临时使用**镜像地址**安装指定包。       |
| pip config set global.index-url 地址 | 设置 pip 所使用的镜像地址。            |
| pip config list                      | 查看当前环境的 pip 配置。              |
| pip config unset global.index-url    | 让 pip 恢复使用官方默认的地址。        |
| pip list                             | 列出当前环境中，已安装的所有第三方包。 |
| pip uninstall 包名                   | 从当前环境中卸载指定的第三方包。       |

#### 3️⃣安装一个第三方包

以安装numpy包为例（注意：请务必使用管理员身份运行 cmd）

![document_image_rId148.png](../../../assets/posts/python/document_image_rId148.png)

💡思考：numpy安装到哪里去了呢？ ———— 全局环境

#### 4️⃣全局环境 vs 虚拟环境

- 什么是环境？ —— 所谓环境就是指：python 解释器 + 依赖包。

- Python 环境分类两种，分别是全局环境（系统环境）、虚拟环境。

所有项目共用全局环境容易互相影响和干扰，虚拟环境可以解决这个问题，二者结构如下图：

1. 图中的 Python 安装目录中的文件，构成了全局环境（系统环境）。

2. 图中的.venv中的文件构成了虚拟环境。

3. 虚拟环境有自己独立的一套：Python 解释器、pip 命令、第三方依赖包，不和其它项目产生干扰。

4. 虚拟环境和全局环境共用的东西，只有标准库。

![document_image_rId149.png](../../../assets/posts/python/document_image_rId149.png)

在cmd中不做任何处理，直接通过pip安装的包，都是安装在了全局环境中，如果想在虚拟环境中安装包，需要切到虚拟环境目录后，通过activate命令切换到虚拟环境。

备注：使用deactivate可以退出虚拟环境。

![document_image_rId150.png](../../../assets/posts/python/document_image_rId150.png)

## 3. 创建全局环境项目

通过 Pycharm 创建项目时，进行如下配置，即可创建全局环境：

![document_image_rId151.png](../../../assets/posts/python/document_image_rId151.png)

在全局环境中安装好这两个包：numpy、pyfiglet，随后进行测试：

# 使用安装在全局环境中的第三方包numpy

import numpy as np
result = np.random.randint(10, 100, size=10)
print(result)
print(type(result))
print(result.max())
print(result.min())

# 使用安装在全局环境中的第三方包pyfiglet

from pyfiglet import figlet_format
result = figlet_format('hello')
print(result)

# 使用全局的标准库

from collections import Counter
list1 = [10, 20, 30, 40, 20, 30, 20, 30, 10, 10, 10]
res = Counter(list1)
print(res)

---

结论：基于全局环境的项目，可以使用：全局环境中的第三方包，也可以使用全局的标准库。

## 4. 创建虚拟环境项目

通过 Pycharm 创建项目时，进行如下配置，即可创建虚拟环境：

![document_image_rId152.png](../../../assets/posts/python/document_image_rId152.png)

给虚拟环境安装第三方包的方式有三种：

1️⃣通过 cmd 安装

先切换到虚拟环境

![document_image_rId153.png](../../../assets/posts/python/document_image_rId153.png)

随后会切换到虚拟环境

![document_image_rId154.png](../../../assets/posts/python/document_image_rId154.png)

随后安装自己想要的包（例如：faker）

![document_image_rId155.png](../../../assets/posts/python/document_image_rId155.png)

2️⃣通过 Pycharm 中的命令行窗口安装

在 Pycharm 中打开命令行，会自动激活当前目录的虚拟环境

![document_image_rId156.png](../../../assets/posts/python/document_image_rId156.png)

随后安装自己想要的包（例如：jieba）

![document_image_rId157.png](../../../assets/posts/python/document_image_rId157.png)

3️⃣通过 Pycharm 提供的可视化工具安装

点击 Pycharm 右下角，随后选择解析器设置

![document_image_rId158.png](../../../assets/posts/python/document_image_rId158.png)

随后点击加号

![document_image_rId159.png](../../../assets/posts/python/document_image_rId159.png)

在搜索框里输入自己想安装的包（例如：cn2an），随后点击安装即可

![document_image_rId160.png](../../../assets/posts/python/document_image_rId160.png)

测试使用虚拟环境的第三方包

# 使用安装在当前虚拟环境中的第三方包faker

from faker import Faker
f = Faker('zh_CN')
print(f.name())
print(f.address())
print(f.phone_number())

# 使用安装在当前虚拟环境中的第三方包jieba

import jieba
result = jieba.lcut('南京市长江大桥')
print(result)

# 使用安装在当前虚拟环境中的第三方包cn2an

import cn2an
print(cn2an.cn2an('九千七百四十三'))

# 使用全局的标准库

from collections import Counter
list1 = [10, 20, 30, 40, 20, 30, 20, 30, 10, 10, 10]
res = Counter(list1)
print(res)

---

结论：基于虚拟环境的项目，可以使用：虚拟环境中的第三方包，也可以使用全局的标准库。

# 第 11 章 迭代器 vs 生成器

## 1. 迭代器

先区分两个概念：可迭代对象（iterable）、迭代器（iterator）

### 1️⃣可迭代对象（iterable）

概念：能被 for 循环遍历的对象，就是可迭代对象（iterable）

如下这些都是可迭代对象（iterable）：

names = ['张三', '李四', '王五']
citys = ('北京', '上海', '深圳')
msg = 'hello'

for item in names:
print(item)

---

如下这些不是可迭代对象（iterable）：

age = 10
def test():
pass

for item in test:
print(item)
endregion

---

可迭代对象都拥有**iter**方法。

names = ['张三', '李四', '王五']
citys = ('北京', '上海', '深圳')
msg = 'hello'
age = 10
def test():
pass

names.**iter**()
citys.**iter**()
msg.**iter**()

print(hasattr(names, '**iter**'))
print(hasattr(citys, '**iter**'))
print(hasattr(msg, '**iter**'))
print(hasattr(age, '**iter**'))
print(hasattr(test, '**iter**'))

---

### 2️⃣迭代器（iterator）

调用**iter**方法会得到：迭代器(iterator)

- 备注1：**iter**是一个魔法方法，当调用iter函数时，**iter**会自动调用。

- 备注2：可迭代对象.**iter**() 等价于： iter(可迭代对象)。

- 备注3：如果iter(obj)能得到一个迭代器(iterator)，那obj就是可迭代对象。

names = ['张三', '李四', '王五']
citys = ('北京', '上海', '深圳')
msg = 'hello'

print(names.**iter**())
print(citys.**iter**())
print(msg.**iter**())

print(iter(names))
print(iter(citys))
print(iter(msg))

---

迭代器（iterator）拥有**next**方法，每次调用都会根据当前的状态，返回下一个元素。

- 备注1：迭代器.**next**() 等价于 next(迭代器)。

- 备注2：当所有元素全都取出后，若继续调用**next**，Python会抛出StopIteration异常。

names = ['张三', '李四', '王五']
it = iter(names)
print(it.**next**())
print(it.**next**())
print(it.**next**())
print(it.**next**())

print(next(it))
print(next(it))
print(next(it))
print(next(it))

---

编写for循环遍历names列表

names = ['张三', '李四', '王五']
for item in names:
print(item)

---

for循环背后的逻辑

names = ['张三', '李四', '王五']

# 1️⃣调用【可迭代对象的**iter**方法】获取到一个迭代器(iterator)

it = iter(names)

# 2️⃣开启一个无限循环

while True:
try: # 3️⃣调用**next**方法，获取下一个元素
item = next(it)
print(item)
except StopIteration: # 4️⃣捕获 StopIteration 异常，随后结束循环
break

---

迭代器（iterator）也拥有**iter**方法，并且其返回值是迭代器自身。

这么设计的原因：让 for 循环也能遍历迭代器（即：为了让 iter(迭代器) 不出错）。

names = ['张三', '李四', '王五']

it = iter(names)
print(it)

result = iter(it)
print(result)

x = iter(result)
print(x)

it = iter(names)
for item in it:
print(item)

---

迭代器协议：一个对象如果同时满足如下规范，那该对象就是一个迭代器：

1. 能被iter()接受。

2. 能被next()一步一步取值。

迭代器是一次性的，状态只会向前推进，且不会自动重置（迭代器在遍历的过程中会被“消耗”）。

names = ['张三', '李四', '王五']
it1 = iter(names)
it2 = iter(names)

print(it1)
print(it2)

print(next(it1))
print(next(it1))
print(next(it1))
print(next(it1)) # 此行代码会抛出异常，因为此时迭代器已经被耗尽了

# 如想重新依次获取元素，需要使用新的迭代器it2

print(next(it2))
print(next(it2))
print(next(it2))

---

### 3️⃣迭代器的应用

需求：让for循环可以遍历Person的实例对象。

实现方式1️⃣：

class Person:
def **init**(self, name, age, gender, address):
self.name = name
self.age = age
self.gender = gender
self.address = address

    def __iter__(self):
        return PersonIterator(self)

class PersonIterator:
def **init**(self, p): # 将外部传进来的数据保存好
self.p = p # 设置迭代器的初始化状态（指针位置）
self.index = 0 # 配置好要遍历的内容
self.attrs = [p.name, p.age, p.gender, p.address]

    # 迭代器的__iter__方法会返回迭代器自身
    def __iter__(self):
        return self

    # 每次调用__next__方法，会根据当前的状态，返回下一个元素
    def __next__(self):
        # 如果指针的位置超出范围，那就抛出StopIteration异常
        if self.index >= len(self.attrs):
            raise StopIteration
        # 获取要返回的内容
        value = self.attrs[self.index]
        # 更新迭代器状态（指针位置）
        self.index += 1
        # 返回value
        return value

# 目标：

p1 = Person('张三', 18, '男', '北京昌平')

for item in p1:
print(item)

for item in p1:
print(item)

---

实现方式2️⃣

class Person:
def **init**(self, name, age, gender, address):
self.name = name
self.age = age
self.gender = gender
self.address = address # 设置迭代器的初始化状态（指针位置）
self.**index = 0 # 配置好要遍历的内容
self.**attrs = [name, age, gender, address]

    def __iter__(self):
        self.__index = 0
        return self

    def __next__(self):
        # 如果指针的位置超出范围，那就抛出StopIteration异常
        if self.__index >= len(self.__attrs):
            raise StopIteration
        # 获取要返回的内容
        value = self.__attrs[self.__index]
        # 更新迭代器状态（指针位置）
        self.__index += 1
        # 返回value
        return value

# 目标：

# 下面的p1既是可迭代对象，又是迭代器

p1 = Person('张三', 18, '男', '北京昌平')

for item in p1:
print(item)

for item in p1:
print(item)

---

进阶：迭代器玩的就是**next**

from cn2an import an2cn
class Person:
def **init**(self, name, age, gender, address):
self.name = name
self.age = age
self.gender = gender
self.address = address # 设置迭代器的初始化状态（指针位置）
self.**index = 0 # 配置好要遍历的内容
self.**attrs = [name, age, gender, address]

    def __iter__(self):
        self.__index = 0
        return self

    def __next__(self):
        # 如果指针的位置超出范围，那就抛出StopIteration异常
        if self.__index >= len(self.__attrs):
            raise StopIteration
        # 获取要返回的内容
        value = self.__attrs[self.__index]
        # 将字符串转为大写
        if isinstance(value, str):
            value = value.upper()
        # 将数字转为汉语形式
        if isinstance(value, int):
            value = an2cn(value)
        # 更新迭代器状态（指针位置）
        self.__index += 1
        # 返回value
        return value

# 目标：

# 下面的p1既是可迭代对象，又是迭代器

p1 = Person('zhangsan', 18, '男', '北京昌平')

for item in p1:
print(item)

---

### 4️⃣迭代器的优势

1. 迭代器是惰性计算，不会一次性生成所有结果，所以能显著降低内存占用。

2. 当数据量很大，不确定要用多少结果时，推荐使用迭代器。

使用迭代器实现【斐波那契数列】：

class Fibo:
def **init**(self, total): # 要生成多少个数
self.total = total # 当前生成到第几个了（计数器，指针）
self.index = 0 # 初始的两个值
self.pre = 1
self.cur = 1

    def __iter__(self):
        return self

    def __next__(self):
        # 当生成足够数量后，抛出StopIteration异常
        if self.index >= self.total:
            raise StopIteration
        # 前两项都是1
        if self.index < 2:
            value = 1
        else:
            # 新的结果等于前两项的和
            value = self.pre + self.cur
            # 更新一下pre和cur
            self.pre = self.cur
            self.cur = value
        # 计数器+1
        self.index += 1
        # 返回value
        return value

---

不使用迭代器实现【斐波那契数列】：

def fibo(total):
if total <= 0:
return []
if total == 1:
return [1]
nums = [1, 1]
for i in range(2, total):
nums.append(nums[-1] + nums[-2])
return nums

---

分析内存占用情况：

分别运行如下两段代码后，会发现迭代器实现明显节约内存。

tracemalloc.start()
f1 = Fibo(0)
m = tracemalloc.get_traced_memory()[1]
print(f'内存占用是：{m / 1024 / 1024}MB')

---

tracemalloc.start()
f1 = fibo(0)
m = tracemalloc.get_traced_memory()[1]
print(f'内存占用是：{m / 1024 / 1024}MB')

---

## 2. 生成器

### 1️⃣两个概念

1. 生成器函数：函数体中如果出现了yield关键字，那该函数是『生成器函数』。

2. 生成器对象：调用『生成器函数』时，其函数体不会立刻执行，而是返回一个『生成器对象』。

备注：不管能否执行到yield所在的位置，只要函数中有yield，那该函数就是『生成器函数』。

def demo():
print('demo函数开始执行了')
print(100)
yield
a = 200
print(a)

d = demo()
print(d)

---

### 2️⃣几个细节

写在『生成器函数』中的代码，需要通过『生成器对象』来执行：

1. 调用『生成器对象』的**next**方法，会让『生成器函数』中的代码开始执行。

2. 当『生成器函数』中的代码开始执行后，遇到yield会“暂停”，并会记录“暂停”的位置。

3. 后续调用**next**方法时，都会从上一次“暂停”的位置，继续运行，直到再次遇到 yield。

4. 遇到return会抛出StopIteration异常，并将return后面的表达式，作为异常信息。

5. yield后面所写的表达式，会作为本次**next**方法的返回值。

def demo():
print('demo函数开始执行了')
print(100)
yield '我是第1个yield所返回的数据'
a = 200
print(a)
yield '我是第2个yield所返回的数据'
b = 300
print(b)
return '尚硅谷'

d = demo()
r1 = next(d)
print(r1)
r2 = next(d)
print(r2)
try:
next(d)
except StopIteration as e:
print(e)

---

生成器对象是一种特殊的迭代器（本质是通过yield自动实现了迭代器协议）

def demo():
print('demo函数开始执行了')
print(100)
yield '我是第1个yield所返回的数据'
a = 200
print(a)
yield '我是第2个yield所返回的数据'
b = 300
print(b)
return '尚硅谷'

d = demo()

# 验证：生成器对象d，和迭代器一样，也拥有：**iter** 和 **next** 方法

print(hasattr(d, '**iter**'))
print(hasattr(d, '**next**'))

# 验证：生成器对象的**iter**方法，和迭代器一样，返回的也是自身

result = iter(d)
print(result == d)

# for循环遍历生成器

for item in d:
print(item)

# for循环背后的逻辑

gen = iter(d)
while True:
try:
value = next(gen)
print(value)
except StopIteration:
break

---

yield也能写在循环里

region
def create_car(total):
for index in range(1, total + 1):
yield f'我是第{index}台车'

# cars是生成器对象

cars = create_car(5)

# 调用一次cars的**next**方法，就会得到一台车

c1 = next(cars)
print(c1)
c2 = next(cars)
print(c2)
c3 = next(cars)
print(c3)
c4 = next(cars)
print(c4)
c5 = next(cars)
print(c5)

for car in cars:
print(car)
endregion

---

yield from能把一个『可迭代对象』里的东西依次yield出去。(替代：for + yield)

def demo():
nums = [10, 20, 30, 40]
yield from nums

d = demo()
r1 = next(d)
print(r1)
r2 = next(d)
print(r2)
r3 = next(d)
print(r3)
r4 = next(d)
print(r4)

for item in d:
print(item)

---

使用：生成器.send(值) 可以让生成器继续执行的同时，给上一次yield传值。

备注1：next只能取值，send既能取值，也能送值。

备注2：第一次启动生成器，不能传值！（或者说只能传 None 值）

def demo():
print('demo函数开始执行了')
print(100)
a = yield '我是第1个yield所返回的数据'
print(a)
b = yield '我是第2个yield所返回的数据'
print(b)
return '尚硅谷'

d = demo()
r1 = next(d) # 此处等价于 d.send(None)
print(r1)
r2 = d.send(666)
print(r2)
try:
d.send(888)
except StopIteration as e:
print(e)

---

### 3️⃣生成器的应用

用生成器实现遍历Person类的实例对象：

class Person:
def **init**(self, name, age, gender, address):
self.name = name
self.age = age
self.gender = gender
self.address = address
self.\_\_attr = [name, age, gender, address]

    def __iter__(self):
        # yield self.name
        # yield self.age
        # yield self.gender
        # yield self.address
        yield from self.__attr

p1 = Person('张三', 18, '男', '北京昌平')

# 目标：

for attr in p1:
print(attr)

---

用生成器实现斐波那契数列：

def fibo(total):
pre = 1
cur = 1

    for index in range(total):
        if index < 2:
            yield 1
        else:
            value = pre + cur
            pre = cur
            cur = value
            yield value

f1 = fibo(10)

for item in f1:
print(item)

---

无论是迭代器，还是生成器对象，都可以用list、tuple、set等直接拿到其里面的所有内容（注意：如果数据量很大，可能会挤爆内存）

def fibo(total):
pre = 1
cur = 1

    for index in range(total):
        if index < 2:
            yield 1
        else:
            value = pre + cur
            pre = cur
            cur = value
            yield value

f1 = fibo(10)

result = set(f1)
print(result)

---

### 4️⃣生成器表达式

生成器表达式：一种用类似列表推导式的语法，快速创建生成器对象的方式。

语法格式：(表达式 for 变量 in 可迭代对象)。

什么时候适合用生成器表达式？———— 当“每个结果，只依赖当前这一个元素”时。

nums = [10, 20, 30, 40]

# 列表推导式

result1 = [n * 2 for n in nums]
print(result1)

# 生成器表达式（和列表推导式很像，不要搞混）

result2 = (n \* 2 for n in nums)

for item in result2:
print(item)

---

# 第 12 章 文件操作

## 1. 文件的分类

### 1️⃣纯文本文件

1. 读取和存储时，要遵循某种『字符编码』规范（如：UTF-8 等）进行编码和解码，最终以『二进制』的形式存储。

2. 『纯文本文件』最终会呈现为：可以直接阅读的文本信息。

3. 常见的『纯文本文件』有：.txt .py .md .html 等。

### 2️⃣二进制文件

1. 读取和存储时，不涉及字符编码，会按照某种『文件格式规范』把内容转为『二进制』进行存储。

2. 二进制文件需要由『能够识别其格式的软件』进行解析，最终的呈现形式多种多样（音频、视频、图像、幻灯片等）。

3. 常见的二进制文件有：.mp3 .mp4 .doc .ppt .jpg .png 等。

## 2. 绝对路径 vs 相对路径

### 1️⃣绝对路径：

从文件系统的『根目录』开始，完整描述文件或目录所在的位置。

举例：D:/demo/test/a.txt

### 2️⃣相对路径：

以当前『工作目录』为参照，描述目标文件或目录相对于它的位置。

举例：../../a.txt（其中..表示上一级目录）

## 3. Python 中操作文件的标准流程

标准流程成如下：

1. 创建『文件对象』

2. 操作文件（读取、写入 等）

3. 关闭文件

文件操作的核心 —— open函数

open函数最常用的三个参数如下：

1. file：要操作的文件路径

2. mode：文件的打开模式

r ：读取（默认值）

w ：写入，并先截断文件

x ：排它性创建，如果文件已存在，则创建失败

a ：打开文件用于写入，如果文件存在，则在文件末尾追加内容

b ：二进制模式

t ：文本模式（默认值）

- ：打开用于更新（读取与写入）

3. encoding：字符编码

## 4. 读取文件

### 1️⃣read方法

- **概述：**使用『文件对象』的read方法，读取文件中的内容。

- **方法说明：**

1. read(size)中的size是可选参数。

🔸若不传递size参数，表示：读取文件中所有的内容（注意内存占用！）。

🔸若传递了size参数，表示：读取文件中指定个数的字符，或指定大小的字节。

2. read会从上一次read的位置继续读取，若到达文件末尾后继续读取，将返回空字符串。

- **示例代码：**

# 第一步：创建『文件对象』

# 完整写法

# file = open(file='a.txt', mode='rt', encoding='utf-8')

# 简写

file = open('a.txt', 'rt', encoding='utf-8')

# 使用绝对路径读取

# file = open('D:/test/atguigu.txt', 'rt', encoding='utf-8')

# 读取二进制文件

# file = open('D:/test/girl.jpg', 'rb')

# 第二步：操作文件（读取）

# 多次调用read去逐步读取文件

r1 = file.read(2)
r2 = file.read(3)
r3 = file.read(4)
r4 = file.read()
print(r1, end='')
print(r2, end='')
print(r3, end='')
print(r4, end='')

# 用循环配合多次read（对内存友好）

while True:
result = file.read(10)
if result == '':
break
print(result, end='')

# 第三步：关闭文件

file.close()

---

### 2️⃣readline方法

- **概述：**使用文件对象的readline方法，读取文件中的一行。

- **方法说明：**

1. readline(size) 中的size是可选参数。

🔸若不传递size参数，表示：读取当前这一行所有的内容。

🔸若传递了size参数，表示：表示读取当前行时，最多能读取的字符数，或字节数

🔸注意：size不是行数。

2. readline方法，也是从上一次位置继续读取，若到达文件末尾后继续读取，返回空字符串。

- **示例代码：**

# 第一步：创建『文件对象』

file = open('a.txt', 'rt', encoding='utf-8')

# 第二步：操作文件（读取）

# 依次调用readline逐行读取

r1 = file.readline()
r2 = file.readline()
r3 = file.readline()
r4 = file.readline()
print(r1.strip())
print(r2.strip())
print(r3.strip())
print(r4.strip())

# 通过循环配合readline逐行读取

while True:
line = file.readline()
if line == '':
break # print(line.strip())
print(line, end='')

# 第三步：关闭文件

file.close()

---

### 3️⃣for 循环遍历文件对象

- **概述：**可以使用for循环直接遍历文件对象（逐行遍历）。

- **示例代码：**

# 第一步：创建『文件对象』

file = open('a.txt', 'rt', encoding='utf-8')

# 第二步：操作文件（读取）

for line in file:
print(line, end='')

# 第三步：关闭文件

file.close()

---

### 4️⃣readlines方法

- **概述：**使用文件对象的readlines方法，一次性按“行”读完，返回一个列表。

- **方法说明：**

1. readlines(hint) 中的hint是可选参数。

🔸若不传递hint参数，表示：读取当前文件的所有行。

🔸若传递了hint参数，表示：期望读取的【字符个数 或 字节数】（hint不是行数）。

2. 注意：由于readlines是一次性读取文件的所有内容，所以不适合读取体积较大的文件。

- **示例代码：**

# 第一步：创建『文件对象』

file = open('a.txt', 'rt', encoding='utf-8')

# 第二步：操作文件（读取）

result = file.readlines()
print(result)

# 第三步：关闭文件

file.close()

---

### ⭐️最佳实践

- **概述：**更推荐使用with上下文管理器，结合for循环遍历，逐行读取文件。

with open('a.txt', 'rt', encoding='utf-8') as file:
for line in file:
print(line, end='')

---

## 5. 关于with

- **概述：**Python 中的with主要用于管理程序中“需要成对出现的操作”，例如：

🔸上锁 / 解锁

🔸打开 / 关闭

🔸借用 / 归还

- **使用with的目标：**编码者只管做具体的事，“进入”和“离开”的事，让 Python 自动处理。

- **语法格式：**

with 能得到一个上下文管理器的表达式 as 变量:
具体的事1
具体的事2
具体的事3

---

- **上下文管理器协议：**

1. **enter** 方法：with中的代码执行【之前】调用，其返回值会赋值给as后的变量。

2. **exit** 方法：with中的代码执行【结束后】调用（无论是with中否出现异常都会调用）。

- **测试代码：**

# 定义一个 Person 类，让其实例对象遵循：上下文管理器协议

class Person:
def **init**(self, name, age):
self.name = name
self.age = age

    def speak(self):
        print(f'我叫{self.name}，年龄是{self.age}')

    def __enter__(self):
        print('-----我是进入的逻辑-----')
        return self

    # 当 with 中的代码发生异常时，__exit__ 方法的返回值规则如下：
    #   🔸返回“真”：表示异常【已经】被处理，异常【不会】被继续抛出。
    #   🔸返回“假”：表示异常【没有】被处理，异常【会】被继续抛出。
    def __exit__(self, exc_type, exc_val, exc_tb):
        print('-----我是离开的逻辑-----')
        # exc_type  : 异常类型
        # exc_val   : 异常对象
        # exc_tb    : 异常追踪信息
        if exc_type:
            print(f'异常类型：{exc_type}')
            print(f'异常对象：{exc_val}')
            print(f'异常追踪信息：{exc_tb}')
        return True

# 1.计算 with 后面的表达式，得到一个『上下文管理器』。

# 2.调用『上下文管理器』的 **enter**() 方法，并将其返回值赋给 as 后面的变量。

# 3.执行 with 所管理的代码。

# 4.无论代 with 中的代码，是正常结束，还是发生异常，都会自动调用『上下文管理器』的 **exit** 方法。

with Person('张三', 18) as p1:
p1.speak() # p1.study()
print(666)

---

## 6. 写入文件

### 1️⃣w模式

- **概述**：w模式是写入模式，写入前会先截断文件（清空文件）。

- **代码：**

with open('b.txt', 'wt', encoding='utf-8') as file:
file.write('你好')

---

### 2️⃣x模式

- **概述：**x模式是排它性创建，如果文件已存在，则创建失败。

- **代码：**

with open('demo.txt', 'xt', encoding='utf-8') as file:
file.write('你好')

---

### 3️⃣a模式

- **概述：**打开文件用于写入，如果文件存在，则在文件末尾追加内容。

- **代码：**

with open('a.txt', 'at', encoding='utf-8') as file:
file.write('你好')

---

## 7. flush方法

- **概述：**Python 写入文件时，并不是每写一次就立刻落盘，而是：先写到“缓冲区”里。

- **flush方法：**把缓冲区中的数据，立刻写入到文件中。

- **测试代码**：

import time
with open('demo.txt', 'at', encoding='utf-8') as file:
file.write('你好1')
file.write('你好2')
file.flush()
time.sleep(10000)
file.write('你好3')
file.write('你好4')

---

## 8. 组合模式

### 1️⃣rt+模式

- **概述：**r模式可以读取，+模式可以更新（读取或写入），所以rt+模式可读可写。

- **注意：**r模式打开文件后，文件指针在起始位置。

- **备注：**由于t是默认值，所以rt+中的t可以省略。

- **代码：**

with open('a.txt', 'rt+', encoding='utf-8') as file: # seek(offset, whence)方法：用于改变文件对象指针的位置，参数说明如下：# offset：偏移量，要移动多少距离 # whence：参考点，从哪里开始计算偏移，有三种取值：# 0：从文件开头计算（默认值）# 1：从当前位置计算 # 2：从文件末尾计算 # 注意：在文本模式下，不要随意去定位中文字符位置，否则可能破坏文件编码。
file.seek(0, 0)
file.write('你好')

---

### 2️⃣wt+模式

- **概述：**w模式可以写入，+模式可以用于更新（读取或写入），所以wt+模式可读可写。

- **注意：**w模式打开文件后，文件指针在起始位置，但write方法执行完后，指针在文件结束位置。

- **备注：**由于t是默认值，所以wt+中的t可以省略。

- **代码：**

with open('a.txt', 'wt+', encoding='utf-8') as file:
file.write('你好')
file.seek(0, 0)
result = file.read()
print(result)

---

### 3️⃣xt+模式

- **概述：**x模式可以写入，+模式可以用于更新（读取或写入），所以xt+模式可读可写。

- **注意：**x模式打开文件后，文件指针在起始位置。

- **备注：**由于t是默认值，所以xt+中的t可以省略。

- **代码：**

with open('demo3.txt', 'xt+', encoding='utf-8') as file:
file.write('你好')
file.seek(0, 0)
result = file.read()
print(result)

---

### 3️⃣at+模式

- **概述：**a模式可以追加内容，+模式可以用于更新（读取或写入），所以at+模式可读可写。

- **注意：**a模式打开文件后，文件指针在结束位置。

- **备注：**由于t是默认值，所以at+中的t可以省略。

- **代码：**

with open('a.txt', 'at+', encoding='utf-8') as file:
file.write('你好')
file.seek(0, 0)
result = file.read()
print(result)

---

## 9. 目录操作

Python 中常见的目录操作如下：

import os
import shutil

# 1️⃣os.mkdir(path)：创建“单级”目录（如果目录已经存在，则会抛出异常）

os.mkdir('D:/demo')

# 2️⃣os.makedirs(path)：创建“多级”目录（如果路径中的所有目录都已经存在，则会抛出异常）

os.makedirs('D:/demo/aa/bb')

# 3️⃣os.rmdir(path)：删除空目录（如果目录不存在，或目录非空，都会抛出异常）

os.rmdir('D:/demo/aa/bb')

# 4️⃣os.removedirs(path)：递归删除空目录，在成功删除末尾一级目录后，会“向上”尝试把父级目录也删除

# （直到父目录不是空目录）

os.removedirs('D:/demo/aa/bb')

# 5️⃣os.path.exists(path)：判断路径是否存在（文件/目录都算）

result = os.path.exists('D:/demo/aa/bb')
print(result)

# 6️⃣os.path.isdir(path)：用于判断路径，具体规则如下：

# 1.路径不存在 ==================> 返回 False

# 2.路径存在，但指向的是文件 =====> 返回 False

# 3.路径存在，并且是目录 =======> 返回 True

result = os.path.isdir('D:/demo/aa/bb')
print(result)

# 7️⃣os.path.isfile(path)：判断是否为文件

result = os.path.isfile('D:/demo/aa/bb')
print(result)

# 8️⃣os.scandir(path)：扫描指定目录

result = os.scandir('D:/demo')
for item in result:
print('目录' if item.is_dir() else '文件', item.name)

# 9️⃣os.walk(path)：按层级，递归地遍历指定目录下，所有的子目录和文件

result = os.walk('D:/demo')
for item in result:
print(item)

# ⚠️危险操作：删除有内容的目录

shutil.rmtree('D:/demo')

---

## 10. 两个小练习

**练习 1：**将一个二进制文件复制到指定位置。

import os

# 源文件

source = 'music.mp3'

# 目标目录

target = 'D:/media'

# 如果目标目录不存在，那就去创建

if not os.path.isdir(target):
os.makedirs(target)

with open(source, 'rb') as f1, open(target + '/' + 'my_music.mp3', 'wb') as f2:
while True: # 每次只读取1KB
data = f1.read(1024) # 如果文件读取完毕了，就跳出循环
if not data:
break # 向目标文件中写入数据
f2.write(data)
print('复制完毕')

---

**练习 2：**日志记录，需求如下：

1. 用户输入用户名和密码后，程序进行校验：

2. 用户名不存在，提示“用户名未注册”，并记录日志。

3. 用户名存在，但密码错误，提示“密码错误”，并记录日志。

4. 用户名和密码均正确，提示“登录成功”，并记录日志。

import time

# 准备一些用户

users = {
'张三': '123456',
'李四': '888888',
'王五': 'abc123'
}

# 提示输入信息

username = input('请输入用户名：')
password = input('请输入密码：')

# 获取当前的时间

now = time.strftime('%Y-%m-%d %H:%M:%S')

# 如果用户名不在users中

if username not in users:
print('用户名未注册')
with open('log.txt', 'at', encoding='utf-8') as file:
file.write(f'{now} {username} 登录失败（用户未注册）n')

# 如果密码不正确

elif users[username] != password:
print('密码不正确')
with open('log.txt', 'at', encoding='utf-8') as file:
file.write(f'{now} {username} 密码错误 n')

# 登录成功

else:
print('登录成功！')
with open('log.txt', 'at', encoding='utf-8') as file:
file.write(f'{now} {username} 登录成功 n')

---

# 第 13 章 进程与线程

## 1. 一些核心概念

### 1️⃣并发 vs 并行

1. **并发：**

🔸概念：在一段时间内，当 CPU 面对多个任务时，会将每个任务交替着执行一段时间。

🔸特点：

(1). 对于某个瞬间，CPU实际上只在执行一个任务。

(2). CPU通过高频切换不同的任务，让每个任务都能得到推进，仿佛多个任务在“同时执行”。

2. **并行：**

🔸概念：并行依赖于多个CPU，或多核心的CPU，在同一时刻，每个核心都在执行不同的任务

🔸特点：

(1). 对于某个瞬间，每个CPU（或每个核心）都在执行不同的任务。

(2). 通过多个CPU（或多个核心）同时工作的方式，让多个任务真的在同时执行。

![document_image_rId161.png](../../../assets/posts/python/document_image_rId161.png)

![document_image_rId162.png](../../../assets/posts/python/document_image_rId162.png)

**注意**：现代操作系统中，并发与并行通常同时存在。

### 2️⃣ 同步 vs 异步

1. **同步(sync)：**

🔸概念：发起一个任务之后，需要等该任务完成后，才能继续执行后续任务。

🔸表现：当前执行流会被『阻塞』。

2. **异步(async)：**

🔸概念：发起一个任务之后，不必等该任务完成，就可以继续执行其他任务。

🔸备注：虽然不必等待任务完成，但任务完成后，仍然可以通过特定方式获取结果。

🔸表现：当前执行流不会被『阻塞』。

概念对比：

- 并发 / 并行：描述的是任务如何被执行，即：多个任务在执行时，CPU 要如何处理。

- 同步 / 异步：描述的是任务如何被组织和等待，即：是否等当前任务执行完，再进行下一个任务。

⚠️**注意点：**

CPU 的核心数和执行速度，不会改变任务之间的逻辑依赖关系！例如：一旦任务1、任务2、任务3 之间被设计为同步关系，那么：即便 CPU 切换任务的速度再快，核心数量再多，也不会在【任务1】没完成的情况下去启动【任务2】

### 3️⃣进程 vs 线程

1. **进程：**

🔸一个正在运行的程序或软件，背后就对应着一个或多个进程。

🔸进程是操作系统进行资源分配的基本单位。

🔸每个进程都有自己独立的一块内存空间。

2. **线程：**

🔸线程是进程内部的执行单元（一个进程中可以有多个线程）。

🔸线程是操作系统进行 CPU 调度的基本单位。

🔸同一进程内的线程共享进程资源。

## 2. 主进程 \_ 子进程

在操作系统中，每个进程都会对应一个进程编号（PID），并且主进程与子进程是一个相对的概念，比如 A 进程中创建了 B 进程，B 进程中创建了 C 进程，那此时的 B 进程既是 A 进程的子进程，又是 C 进程的（主）父进程

**Python 中查看进程 PID**：

- os.getpid(): 获取当前进程 ID。

- os.getppid(): 获取父进程 ID。

**Windows 命令查看：进程名、父进程 PID、进程 PID**：

- wmic process get Name,ParentProcessId,ProcessId 。

## 3. 使用 Process 创建进程

使用multiprocessing.Process类创建进程对象。

import os
import time
from multiprocessing import Process
print(100, **name**, os.getpid())

# 定义一个 speak 函数，功能是：每隔一秒说话一次（一共说话10次）

def speak():
for index in range(10):
print(f'我在说话{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

# 定义一个 study 函数，功能是：每隔一秒学习一次（一共学习15次）

def study():
for index in range(15):
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

# 注意：一定要写 if **name** == '**main**' 这个判断，原因如下：

# 1.当创建子进程时，Python 并不会把父进程内存里的 speak 函数直接交给子进程。

# 2.Python会启动一个全新的 Python 解释器进程，重新执行当前的 .py 文件（作为模块）。

# 3.在执行过程中，重新定义出一个 speak 函数，交给子进程。

if **name** == '**main**':
print('我是主进程中的【第一行】打印') # 创建两个 Process 类的实例对象（进程对象），分别是 p1 和 p2。# 注意点1：p1 和 p2 就对应着以后的两个子进程，在创建它们的时候，就要指定好他们要执行的任务。# 注意点2：此时的 p1 和 p2 只是代码层面的两个进程对象，操作系统还没有创建 p1 和 p2 两个进程。
p1 = Process(target=speak)
p2 = Process(target=study)

    # 调用进程对象的 start 方法，会立刻向操作系统申请一个进程，并且会将该进程交由操作系统进行调度。
    p1.start()
    p2.start()

    print('我是主进程中的【最后一行】打印')

---

**⚠️注意点：**

在 Windows 中使用 multiprocessing 必须加上 if **name** == '**main**':，原因是：创建子进程时，Python 不会直接拷贝内存里的函数给子进程。Python 会启动一个全新的解释器，重新执行当前的.py文件作为模块。如果不加判断，会无限递归创建子进程。

## 4. 关于 Process 的参数

在实例化 Process 时，可以传递以下参数：

🔸group： 默认值为None（应当始终为None）。

🔸target：子进程要执行的可调用对象，默认值为 None。

🔸name： 进程名称，默认为 None ，如果设置为 None，Python 会自动分配名字。

🔸args： 给 target 传的位置参数（元组）

🔸kwargs：给 target 传的关键字参数（字典）。

🔸daemon：标记进程是否为守护进程，取值为布尔值（默认为 None，表示从创建方继承）。

备注：可以使用 current_process().name 获取当前进程的名字。

import os
import time
from multiprocessing import Process, current_process

def speak(a, b, msg):
for index in range(10):
print(f'{msg}--{a}--{b}--{current_process().name}--我在说话{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

def study():
for index in range(15):
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
p1 = Process(target=speak, name='说话进程', args=(666, 888), kwargs={'msg':'尚硅谷'})
p2 = Process(target=study) # print(p1.name) # print(p2.name)
p1.start()
p2.start()
print('我是主进程中的【最后一行】打印')

---

## 5. 进程控制

### 1️⃣Lock（进程锁）

为了防止多个进程同时打印或操作同一资源导致数据错乱，可以使用 Lock。

**传统用法**：

lock.acquire() # 上锁

# ... 临界区代码 ...

lock.release() # 释放锁

---

**上下文管理器用法 (推荐)**：

with lock: # 自动上锁，退出块时自动释放 # 好处：即便发生异常也能保证释放锁，避免死锁

---

示例代码：

import os
import time
from multiprocessing import Process, Lock

def speak(lock):
for index in range(10): # 上锁：如果锁是空闲的，立刻上锁，继续往下执行；如果锁被别人拿着：当前进程会阻塞等待
lock.acquire()
print('好好', end='')
print('学习', end='')
print('天天', end='')
print('向上') # 释放锁：acquire 和 release 必须成对出现，否则会永远卡住（死等）
lock.release()
time.sleep(1)

def study(lock):
for index in range(15): # with lock: 会自动完成两件事：# (1).进入前：自动执行 lock.acquire() 上锁 # (2).离开后：自动执行 lock.release() 释放锁 # 好处：即便代码块里发生异常，也能保证释放锁，避免“卡死”
with lock:
print('A', end='')
print('B', end='')
print('C', end='')
print('D')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
lock = Lock()
p1 = Process(target=speak, args=(lock,))
p2 = Process(target=study, args=(lock,))
p1.start()
p2.start()
print('我是主进程中的【最后一行】打印')

---

传统 Lock 在面对多次上锁时，会产生死锁状态，解决办法是使用 RLock，示例代码：

import os
import time
from multiprocessing import Process, Lock, RLock

def speak(lock):
for index in range(10):
lock.acquire()
lock.acquire()
print('好好', end='')
print('学习', end='')
print('天天', end='')
print('向上')
lock.release()
lock.release()
time.sleep(1)

def study(lock):
for index in range(15):
with lock:
print('A', end='')
print('B', end='')
print('C', end='')
print('D')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
lock = RLock()
p1 = Process(target=speak, args=(lock,))
p2 = Process(target=study, args=(lock,))
p1.start()
p2.start()
print('我是主进程中的【最后一行】打印')

---

### 2️⃣ join 方法

- **作用**：阻塞当前进程（通常是主进程），直到调用 join 的那个进程执行完毕。

- **参数**：join(timeout)，timeout 为超时时间（秒）。如果时间到了进程还没结束，主进程就不等了，会继续执行。

- **注意**：join 必须在 start() 之后调用。

# join 方法的作用：阻塞当前进程，等 join 前面的进程执行完，再继续往下执行。

# join(timeout)，其中 timeout 是可选参数，表示等多久，单位是秒。

# 注意点：

# 1.p.join() 不是让进程 p 等，而是让“执行这行 join 代码的那个进程”去等，等的是 p 这个进程。

# 2.当达到了 timeout 所指定的时间后，进程并不会终止，只是“不再等”了。

# 3.join 必须在 start 之后

import os
import time
from multiprocessing import Process

def speak():
for index in range(10):
print(f'我在说话{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

def study():
for index in range(15):
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
p1 = Process(target=speak)
p2 = Process(target=study)
p1.start() # 让主进程等 p1 5秒钟
p1.join(5)

    p2.start()
    # p1.join() # 让主进程等 p1 进程执行完毕后，主进程再继续执行。
    # p2.join() # 让主进程等 p2 进程执行完毕后，主进程再继续执行。
    print('我是主进程中的【最后一行】打印')

---

### 3️⃣terminate 方法

- **作用**：向操作系统申请强制终止进程。

- **注意**：使用 terminate 终止进程，**不会执行 finally 代码块**。

- **辅助方法**：is_alive() 可用于查看进程是否还“活着”。

import os
import time
from multiprocessing import Process

def speak():
try:
for index in range(10):
print(f'我在说话{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1) # 注意：使用 terminate 终止进程，不会引起 finally 执行！
finally:
print('我是finally里的逻辑')

def study():
for index in range(15):
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
p1 = Process(target=speak)
p2 = Process(target=study)
p1.start()
p2.start()

    time.sleep(3)
    print('我是主进程，我准备强制终止p1进程........')
    # 向操作系统申请强制终止p1进程
    p1.terminate()
    # 等操作系统彻底终止掉了p1进程
    p1.join()
    # 看一下p1进程是否“活着”
    print(p1.is_alive())

    print('我是主进程中的【最后一行】打印')

---

### 4️⃣ 守护进程 (Daemon)

**什么是守护进程？**

一种 “依附于主进程存在的子进程”，一旦主进程结束，它就会被自动终止。简言之：主进程一死，守护进程必跟着死。

**守护进程的使用场景**：

1. 后台监控类任务

2. 日志 / 统计 / 采样 类任务

3. 辅助型“陪跑任务”

**注意点：**

1. 守护进程必须是 子进程。

2. 主进程结束，守护进程也会随之结束。

3. 守护进程中，不允许再创建新的子进程。

4. 必须在 start 之前，start()之后，不能再设置daemon。

import os
import time
from multiprocessing import Process

def monitor():
while True:
try:
with open('log.txt', 'r', encoding='utf-8') as file:
lines = sum(1 for \_ in file)
except FileNotFoundError:
lines = 0
print(f'我是【守护进程({os.getpid()})】，log.txt 共有{lines}行')
time.sleep(1)

def test():
for index in range(30):
print(f'我是test({os.getpid()})')
time.sleep(1)

if **name** == '**main**':
print(f'我是主进程({os.getpid()})中的【第一行】代码')

    p1 = Process(target=monitor, daemon=True)
    p2 = Process(target=test)

    p1.start()
    p2.start()

    # 向文件中写入数据
    with open('log.txt', 'a', encoding='utf-8') as file:
        for index in range(10):
            file.write(f'尚硅谷{index}n')
            file.flush()
            time.sleep(1)

    print(f'我是主进程({os.getpid()})中的【最后一行】代码')

---

## 6. 进程之间不共享变量

进程之间不共享内存，因此也就不共享任何变量。验证代码如下：

验证代码 1：

# 进程之间不共享内存，因此也就不共享任何变量。

from multiprocessing import Process
num = 100
names = []

def test1():
global num, names
num += 10
names.append('张三')
print(f'我是 test1 进程，操作之后的num是{num}，操作之后的names是{names}')

def test2():
global num, names
num -= 10
names.append('李四')
print(f'我是 test2 进程，操作之后的num是{num}，操作之后的names是{names}')

if **name** == "**main**":
print('主进程中的【第一行】代码')
p1 = Process(target=test1)
p2 = Process(target=test2)

    p1.start()
    p2.start()

    p1.join()
    p2.join()
    print('主进程中的【最后一行】代码', num, names)

---

验证代码 2：

# 进程之间不共享内存，因此也就不共享任何变量。

from multiprocessing import Process

def test1(num, names):
num += 10
names.append('张三')
print(f'我是 test1 进程，操作之后的num是{num}，操作之后的names是{names}')

def test2(num, names):
num -= 10
names.append('李四')
print(f'我是 test2 进程，操作之后的num是{num}，操作之后的names是{names}')

if **name** == "**main**":
num = 100
names = []

    print('主进程中的【第一行】代码')
    p1 = Process(target=test1, args=(num, names))
    p2 = Process(target=test2, args=(num, names))

    p1.start()
    p2.start()

    p1.join()
    p2.join()
    print('主进程中的【最后一行】代码', num, names)

---

注意：

我们正常编写的变量，在多个进程之间是不共享的，但有些对象是天然被多个进程共享的，比如：我们之前讲过的 Lock 和 RLock，我们后面还会学习到很多天然被多个进程锁共享的对象，例如：multiprocessing.Queue

## 7. Queue（队列）

- 我们之前学过 list、tuple、dict，它们的特点是：数据想怎么拿数据，就怎么拿。

- 队列(Queue)是：一种“先进先出”的数据结构（先放进去的数据，一定会先取出来）。

- 队列的常见操作如下：

import time
from multiprocessing import Queue, Process

# 创建一个队列（不限制大小，即：不设置容量上限）

q1 = Queue()

# 创建一个队列（最多能保存3个元素）

q2 = Queue(3)

# 1️⃣put方法：往队列里放数据（入队）

q1.put(10)
q1.put(20)
q1.put(30)

# 2️⃣get方法：从队列里取数据（出队）

value1 = q1.get()
value2 = q1.get()
value3 = q1.get()
print(value1)
print(value2)
print(value3)

# 3️⃣empty方法：判断队列是否为空

result = q1.empty()
print(result)

# 4️⃣full方法：判断队列是否已满

q1.put(10)
q1.put(20)
q1.put(30)
result = q1.full()
print(result)

q2.put(100)
q2.put(200)
q2.put(300)
result = q2.full()
print(result)

# 5️⃣qsize方法：获取队列长度

q1.put(10)
q1.put(20)
q1.put(30)
result = q1.qsize()
print(result)

# 6️⃣队列具备等待模式

q2.put(100)
q2.put(200)
q2.put(300)

# (1).当队列已满，继续 put，就会进入等待模式，等别人调用get方法，取走一个元素

q2.put(400)
print('放入完毕')

# (2).当队列已满，执行：put(元素, timeout=秒数)，就会等待指定秒数。

q2.put(400, timeout=3)
print('放入完毕')

# (3).put_nowait 方法，会直接向队列中添加元素，不会进入等待模式，若队列已满，会抛出异常。

# 备注：put_nowait 等价于 put(元素, block=False)，block的默认值为 True

q2.put_nowait(400)
q2.put(400, block=False)

# get读多了，也会进入等待模式

q2.get()
q2.get()
q2.get()

# (1).当队列已空，继续 get，就会进入等待模式。x

q2.get()

# (2).当队列已空，执行 get(timeout=秒数)，就会等待指定秒数。

q2.get(timeout=3)

# (3).get_nowait 方法，会直接读取队列中的元素，不会进入等待模式，若队列已空，会抛出异常

# 备注：get_nowait 等价于 get(block=False)

q2.get_nowait()
q2.get(block=False)

---

通过多进程演示：当队列满了以后，再次put会等待，当有人从队列中取出元素后，put会继续。

def test(q):
time.sleep(3)
result = q.get()
print('我从队列中取出了一个元素：',result)

# 通过多进程，演示一下：当队列满了以后，再次put会等待，当有人从队列中取出元素后，put会继续。

if **name** == '**main**': # 创建一个队列，让其最多能保存2个元素
q = Queue(2) # put两次，把队列填满
q.put('尚硅谷')
q.put('atguigu')
print(f'队列是否已满：{q.full()}')

    # 创建子进程p1
    p1 = Process(target=test, args=(q, ))
    # 开启子进程p1，让其3秒钟后，从队列中取出一个元素
    p1.start()

    print('即将向已满的队列中添加一个元素........')
    q.put('hello')

    print('目前队列中有的元素是：')
    print(q.get())
    print(q.get())

---

## 8. 使用 Queue 实现进程通信

进程之间是不共享数据的，那如果进程之间如何进行数据沟通（进程通信）呢？手段多种多样，我们本小节给大家说通过Queue 实现进程通信。

核心思想： 一个进程负责生产数据，另一个进程负责消费数据，中间通过 Queue 进行“传话”

import time
from multiprocessing import Process, Queue

# 子进程1：往队列里放数据

def test1(q):
for index in range(5):
print(f'【test1】放入数据：{index}')
q.put(index)
time.sleep(0.5)

# 子进程2：从队列里取数据

def test2(q):
for index in range(5):
data = q.get()
print(f'【test2】取出数据：{data}')
time.sleep(1)

if **name** == '**main**':
q = Queue()

    p1 = Process(target=test1, args=(q,))
    p2 = Process(target=test2, args=(q,))

    p1.start()
    p2.start()

    p1.join()
    p2.join()

---

备注：q 是在主进程中创建的，但可以被子进程使用，因为 multiprocessing.Queue是跨进程的。

为什么数据不会乱掉？ —— 因为队列是先进先出的。

## 9. 使用 Pipe 实现进程通信

Pipe 就像一根“水管”，一头负责发送，另一头负责接收。

1️⃣ **创建管道 **

# Pipe() 会返回两个连接对象，它们分别代表管道的两端。

# duplex用于控制管道为单向还是双向，True表示双向，False表示单向

con1, con2 = Pipe(duplex=True)

# 单向 Pipe 的规则：con1只能发送，con2只能接收。

---

2️⃣**发送与接收**

- send方法： 向管道中发送数据。

- recv方法： 从管道中接收数据。

3️⃣**测试代码：**

import time
from multiprocessing import Process, Pipe

def test1(con1):
time.sleep(2)
con1.send(100)
print('test1发送了100')

def test2(con2):
data = con2.recv()
print(f'test2接收了{data}')

if **name** == '**main**':
con1, con2 = Pipe(duplex=False)
p1 = Process(target=test1, args=(con1,))
p2 = Process(target=test2, args=(con2,))

    p1.start()
    p2.start()

    p1.join()
    p2.join()

---

## 10. 继承 Process 类创建进程

当子进程逻辑比较复杂，或者想把「进程 + 行为」封装成一个整体时，可以使用继承 Process 类的方式去创建进程，这种方式属于“面向对象风格”

1️⃣**核心要点：**

- 必须继承 Process类

- 把子进程要干的事，写进 run() 方法里

- 依然使用start方法启动进程，不要手动调用 run()！

- 若子进程不需要参数，可以不写**init**，若需要参数，则需编写**init**

- 传给的子进程的参数，作为实例属性保存 。

2️⃣**示例代码：**

from multiprocessing import Process
import os, time

class SpeakProcess(Process):
def **init**(self, a, b, **kwargs):
super().**init**(**kwargs)
self.a = a
self.b = b

    def run(self):
        for index in range(10):
            print(f'{self.a}--{self.b}--我在说话{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
            time.sleep(1)

class StudyProcess(Process):
def run(self):
for index in range(15):
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 我的父进程是:{os.getppid()}')
time.sleep(1)

if **name** == '**main**':
print('我是主进程中的【第一行】打印')
p1 = SpeakProcess(100, 200)
p2 = StudyProcess()

    p1.start()
    p2.start()

    p1.join()
    p2.join()

    print('我是主进程中的【最后一行】打印')

---

## 11. 进程池（ProcessPoolExecutor）

截至目前，我们已经学会了创建多个进程一起工作，但是我们仍然面临一个问题：如果每来一个任务就创建一个进程，会很浪费系统资源，因为进程创建 / 销毁成本很高，当有大量任务时，系统资源浪费严重。

使用进程池的优势：如何使用进程池统一管理多个子进程，避免频繁创建 / 销毁进程带来的开销，因为进程池会提前创建固定数量的进程，反复使用它们来执行任务。

1️⃣**创建『进程池执行器』、使用 submit 方法提交任务、使用 shutdown 方法等待任务完成。**

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
time.sleep(1)

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
executor = ProcessPoolExecutor(3) # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主进程）
executor.submit(work, 1)
executor.submit(work, 2)
executor.submit(work, 3)
executor.submit(work, 4)
executor.submit(work, 5)
executor.submit(work, 6)
executor.submit(work, 7) # shutdown 的作用：不再接收新的任务。# wait=True 的作用：阻塞主进程，等待进程池中所有任务执行完毕。
executor.shutdown(wait=True)
print('---------end-------------')

---

2️⃣**获取子进程执行后的返回结果（Future类的实例对象 + result方法）**

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
time.sleep(1)
return f'我是任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
executor = ProcessPoolExecutor(3) # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主进程）# f1 = executor.submit(work, 1) # f2 = executor.submit(work, 2) # f3 = executor.submit(work, 3) # f4 = executor.submit(work, 4) # f5 = executor.submit(work, 5) # f6 = executor.submit(work, 6) # f7 = executor.submit(work, 7)
futures = [executor.submit(work, index) for index in range(1, 8)] # 阻塞主进程，等待进程池中所有任务执行完毕。
executor.shutdown(wait=True) # print(f1.result()) # print(f2.result()) # print(f3.result()) # print(f4.result()) # print(f5.result()) # print(f6.result()) # print(f7.result())
for f in futures:
print(f.result())
print('---------end-------------')

---

3️⃣**使用 as_completed：按“完成顺序”获取结果**

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'我是任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
executor = ProcessPoolExecutor(3) # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主进程）
futures = [executor.submit(work, index) for index in range(1, 8)] # 准备一个 result_list 去收集任务的具体结果
result_list = [] # 收集每个任务的结果
for f in as_completed(futures):
result_list.append(f.result()) # 阻塞主进程，等待进程池中所有任务执行完毕。
executor.shutdown(wait=True) # 打印最终的结
print(result_list)
print('---------end-------------')

---

4️⃣**使用 add_done_callback 方法，为任务添加完成时的回调函数。**

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'我是任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
executor = ProcessPoolExecutor(3) # 准备一个 result_list 列表去收集任务的结果
result_list = [] # 任务完成后的回调函数
def done_func(futrue):
result_list.append(futrue.result()) # 开启7个任务，并指定回调函数
for index in range(1, 8):
f = executor.submit(work, index)
f.add_done_callback(done_func) # 等所有任务都完成
executor.shutdown(wait=True) # 打印最终的结果（按“完成的顺序”获取）
print(result_list)
print('---------end-------------')

---

5️⃣️**使用 map 方法批量提交任务（注意：map方法本身不阻塞，但读取其返回的生成器对象是阻塞的，并且得到结果的顺序，与任务分配的顺序是一致的）**

map方法会把这一批任务提交到进程池里执行，它会立刻返回一个生成器，真正的阻塞发生在：生成器取结果时，如 list(result)

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'我是任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
executor = ProcessPoolExecutor(3) # 通过 map 方法批量提交任务（结果按照提交的顺序来）
results = executor.map(work, [1, 2, 3, 4, 5, 6, 7]) # 获取 results 生成器中的内容
print(list(results)) # 等所有任务都完成
executor.shutdown(wait=True)
print('---------end-------------')

---

6️⃣**使用 with：进程池的“自动回收”写法，离开 with 代码块时自动执行 shutdown(wait=True)**

def work(n):
print(f'work正在执行任务{n}.........{os.getpid()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'我是任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个进程池执行器
with ProcessPoolExecutor(3) as executor: # 通过 map 方法批量提交任务（结果按照提交的顺序来）
results = executor.map(work, [1, 2, 3, 4, 5, 6, 7]) # 获取 results 生成器中的内容
print(list(results))
print('---------end-------------')

---

## 12. 使用 Thread 创建线程

首先我们要明确一个概念：任何一个正在运行的 Python 程序，至少都有一个线程！

1️⃣回顾一下我们之前的代码：

if **name** == '**main**':
print('主进程中的代码')

---

对于上述代码来说：print('主进程中的代码') 确实属于主进程，但更准确地说，是运行在**主进程**里的**主线程**中。

2️⃣线程是进程中的执行单位：

- 一个进程里，至少有一个线程（主线程）

- 一个进程里，也可以有多个线程

- 多个线程之间会： 共享进程的内存空间、 但执行顺序由操作系统调度。

3️⃣示例代码：

import os
import time
from threading import get_native_id, Thread, RLock

def speak(lock):
for index in range(5):
with lock:
print(f'我在说话{index}, 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
time.sleep(1)

def study(lock):
for index in range(5):
with lock:
print(f'我在学习{index}, 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
time.sleep(1)

if **name** == '**main**':
print(f'-------start------- 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
lock = RLock() # Thread 的参数：# 🔸group： 默认值为 None（应当始终为 None）。# 🔸target： 子线程要执行的可调用对象，默认值为 None。# 🔸name： 线程名称，默认为 None。如果设置为 None，Python 会自动分配名字 # 🔸args： 给 target 传的位置参数（元组）。# 🔸kwargs： 给 target 传的关键字参数（字典）。# 🔸daemon： 标记线程是否为守护线程，取值为布尔值（默认为 None）。# 使用 Thread 创建线程对象
t1 = Thread(target=speak, args=(lock,))
t2 = Thread(target=study, args=(lock,)) # 调用线程对象的 start 方法，会立刻将该线程交由操作系统进行调度。
t1.start()
t2.start() # 让主线程等 t1和t2 线程执行完毕后，主线程再继续执行。
t1.join()
t2.join()
print('-------end-------')

---

## 13. 继承 Thread 创建线程

和继承Process创建进程一样，我们也可以继承Thread创建线程。

import os
import time
from threading import get_native_id, Thread, RLock

class SpeakThread(Thread):
def **init**(self, lock, **kwargs):
super().**init**(**kwargs)
self.lock = lock

    def run(self):
        for index in range(5):
            with self.lock:
                print(f'我在说话{index}, 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
            time.sleep(1)

class StudyThread(Thread):
def **init**(self, lock, **kwargs):
super().**init**(**kwargs)
self.lock = lock

    def run(self):
        for index in range(5):
            with self.lock:
                print(f'我在学习{index}, 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
            time.sleep(1)

if **name** == '**main**':
print(f'-------start------- 进程pid是:{os.getpid()}, 线程编号:{get_native_id()}')
lock = RLock() # 继承 Thread 类创建线程对象
t1 = SpeakThread(lock)
t2 = StudyThread(lock) # 调用线程对象的 start 方法，会立刻将该线程交由操作系统进行调度。
t1.start()
t2.start() # 让主线程等 t1和t2 线程执行完毕后，主线程再继续执行。
t1.join()
t2.join()
print('-------end-------')

---

## 14. 线程池

线程池的具体语法，以及各个方法的作用，都和进程池一样

1️⃣**创建『线程池执行器』、使用 submit 方法提交任务、使用 shutdown 方法等待任务完成。**

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
time.sleep(1)

if **name** == '**main**':
print('---------start-------------') # 创建一个线程池执行器
executor = ThreadPoolExecutor(3) # 创建线程锁
lock = RLock() # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主线程）
executor.submit(work, 1, lock)
executor.submit(work, 2, lock)
executor.submit(work, 3, lock)
executor.submit(work, 4, lock)
executor.submit(work, 5, lock)
executor.submit(work, 6, lock)
executor.submit(work, 7, lock) # shutdown 的作用：不再接收新的任务。# wait=True 的作用：阻塞主线程，等待线程池中所有任务执行完毕。
executor.shutdown(wait=True)
print('---------end-------------')

---

2️⃣**获取子线程执行后的返回结果（Future类的实例对象 + result方法）**

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
time.sleep(1)
return f'任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个线程池执行器
executor = ThreadPoolExecutor(3) # 创建线程锁
lock = RLock() # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主线程）
futures = [executor.submit(work, index, lock) for index in range(1, 8)] # 阻塞主线程，等待线程池中所有任务执行完毕。
executor.shutdown(wait=True) # 打印结果
for f in futures:
print(f.result())
print('---------end-------------')

---

3️⃣**使用 as_completed：按“完成顺序”获取结果**

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个线程池执行器
executor = ThreadPoolExecutor(3) # 创建线程锁
lock = RLock() # 使用 submit 方法提交任务（submit 只负责“提交任务”，不会阻塞主线程）
futures = [executor.submit(work, index, lock) for index in range(1, 8)] # 收集每个线程返回的结果
result_list = [] # 将每个线程返回的结果，存入result_list
for f in as_completed(futures):
result_list.append(f.result()) # 阻塞主线程，等待线程池中所有任务执行完毕。
executor.shutdown(wait=True) # 打印最终的结果
print(result_list)
print('---------end-------------')

---

4️⃣**使用 add_done_callback 方法，为任务添加完成时的回调函数**

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个线程池执行器
executor = ThreadPoolExecutor(3) # 创建线程锁
lock = RLock() # 收集每个线程的执行结果
result_list = [] # 定义一个线程执行成功后的回调函数
def done_func(f):
result_list.append(f.result()) # 使用submit提交任务，并指定回调函数
for index in range(1, 8):
f = executor.submit(work, index, lock)
f.add_done_callback(done_func) # 阻塞主线程，等待线程池中所有任务执行完毕。
executor.shutdown(wait=True) # 打印最终的结果
print(result_list)
print('---------end-------------')

---

5️⃣**使用 map 方法批量提交任务（注意：map方法本身不阻塞，但读取其返回的生成器对象是阻塞的，并且得到结果的顺序，与任务分配的顺序是一致的）**

map方法会把这一批任务提交到线程池里执行，它会立刻返回一个生成器，真正的阻塞发生在：生成器取结果时，如 list(result)

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'任务{n}的结果'

if **name** == '**main**':
print('---------start-------------') # 创建一个线程池执行器
executor = ThreadPoolExecutor(3) # 创建线程锁
lock = RLock() # 使用map方法批量提交任务
result = executor.map(work, [1, 2, 3, 4, 5, 6, 7], [lock]\*7) # 打印最终的结果
print(list(result)) # 阻塞主线程，等待线程池中所有任务执行完毕。
executor.shutdown(wait=True)
print('---------end-------------')

---

6️⃣**使用 with：线程池的“自动回收”写法，离开 with 代码块时自动执行 shutdown(wait=True)**

def work(n, lock):
with lock:
print(f'work正在执行任务{n}.........{get_native_id()}')
if n == 1:
time.sleep(15)
elif n == 2:
time.sleep(10)
else:
time.sleep(1)
return f'任务{n}的结果'

if **name** == '**main**':
print('---------start-------------')
with ThreadPoolExecutor(3) as executor: # 创建线程锁
lock = RLock() # 使用map方法批量提交任务
result = executor.map(work, [1, 2, 3, 4, 5, 6, 7], [lock]\*7) # 打印最终的结果
print(list(result))
print('---------end-------------')

---

## 15. GIL 全局解释器锁

**概念：** GIL锁是 CPython 解释器中的一把互斥锁。

**作用：**无论 CPU 有多少个核心，在某一时刻，只允许同一个进程中的一个线程去执行 Python 代码。

**结论：**CPython 解释器中的多线程模型，本质上是并发，而不是并行！（是快速切换，而不是同时进行）

**为何要这样设计**？———— 为了确保解释器级别的数据安全。

如果没有 GIL 锁，那么 Python 底层就可能会出现引用计数错误，导致内存“爆炸”。

![document_image_rId163.png](../../../assets/posts/python/document_image_rId163.png)

GIl 锁何时会被释放？ —— 主动释放（遇到 I/O 操作）、被迫释放（任务超时）

![document_image_rId164.png](../../../assets/posts/python/document_image_rId164.png)

可以使用多进程来发挥多核 CPU 的性能

![document_image_rId165.png](../../../assets/posts/python/document_image_rId165.png)

GIL 对比 lock/Rlock：

![document_image_rId166.png](../../../assets/posts/python/document_image_rId166.png)

结论：GIL 为了确保 Cpython 解释器级别的数据安全，作为日常编码来说，我们对 GIL 是无感的，但对于 Lock/Rlock 是实际编码中使用较多的，Lock/Rlock是为了确保业务路基的完整，例如：

# GIL锁和编码时使用的 Lock 和 Rlock 不是同一个东西。

# Lock 和 Rlock是业务层面的锁，目标是：让业务逻辑别出错

# Rlock示例1：让打印是完整的

import time
from threading import Thread, RLock,current_thread
def show_info1(lock):
for index in range(10):
with lock:
print('尚', end='')
print('硅', end='')
print('谷')

def show_info2(lock):
for index in range(10):
with lock:
print('at', end='')
print('gui', end='')
print('gu')

if **name** == '**main**':
lock = RLock()
t1 = Thread(target=show_info1, args=(lock,))
t2 = Thread(target=show_info2, args=(lock,))
t1.start()
t2.start()

# Rlock示例2：不要让两个窗口卖出同一张票

current = 1

def sale(lock):
global current
while True:
with lock:
if current <= 20:
print(f'{current_thread().name}出售了第{current}张票！')
current += 1
else:
print('票已售空')
break
time.sleep(0.3)

if **name** == '**main**':
lock = RLock()
t1 = Thread(target=sale, name='窗口1', args=(lock,))
t2 = Thread(target=sale, name='窗口2', args=(lock,))
t3 = Thread(target=sale, name='窗口3', args=(lock,))
t1.start()
t2.start()
t3.start()

---

## 16. 多进程 vs 多线程，该如何选择？

![document_image_rId167.png](../../../assets/posts/python/document_image_rId167.png)

CPU密集型任务，更适合用多进程。

import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

# 准备一个 CPU 密集型任务

def cpu_task(n):
print(f'任务{n}开始了')
total = 0
for i in range(10000000):
total += i \* i
return total

if **name** == '_main_':
print('===== 多进程完成【CPU密集型任务】=====')
start = time.time() #开启四个进程进行计算
with ProcessPoolExecutor(4) as executor:
list(executor.map(cpu_task, [1, 2, 3, 4]))
end = time.time() - start
print(f'多进程总耗时：{end}秒')

    # print('===== 多线程完成【CPU密集型任务】=====')
    # start = time.time()
    # # 开启四个线程进行计算
    # with ThreadPoolExecutor(max_workers=4) as executor:
    #     results = list(executor.map(cpu_task, [1, 2, 3, 4]))
    # end = time.time() - start
    # print(f'多线程总耗时：{end}秒')

---

IO密集型任务，更适合用多线程。

import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

# 拷贝文件

def copy*file(index):
with open('a.zip', 'rb') as src, open(f'a*副本{index}.zip', 'wb') as dst:
while True:
data = src.read(1024 \* 1024) # 每次读 1MB
if not data:
break
dst.write(data)

if **name** == '**main**': # print('===== 使用多进程完成【IO密集型任务】 =====') # start = time.time() # with ProcessPoolExecutor(4) as executor: # for i in range(4): # executor.submit(copy_file, i) # end = time.time() - start # print(f'多进程耗时：{end} 秒')

    print('===== 使用多线程完成【IO密集型任务】 =====')
    start = time.time()
    with ThreadPoolExecutor(4) as executor:
        for i in range(4):
            executor.submit(copy_file, i)
    end = time.time() - start
    print(f'多线程耗时：{end} 秒')

---

# 第 14 章 协程

## 1. 什么是协程

**概念：**协程（Coroutine），是一种线程内部的任务调度机制，它通过事件循环，在用户态中实现任务的挂起与恢复执行，从而在遇到 IO 操作时，不让 CPU 等待，而是继续执行其它需要 CPU 的任务。

协程的本质就是：在一个线程里，趁着某些任务在等 IO，把 CPU 交给其它任务去用。

![document_image_rId168.png](../../../assets/posts/python/document_image_rId168.png)

**关键点1️⃣：协程不是线程，也不是进程 **

- 协程不是操作系统提供的，并且 CPU 看不见协程。

- 操作系统不知道协程的存在。

- 协程是程序员在用户态，用代码“设计出来”的任务切换机制。

**关键点2️⃣：协程发生在一个线程内部**

- 协程不是线程之间的切换。

- 而是线程内部多个任务之间的切换。

- 本质是一个线程里，写了很多任务，由事件循环统一调度。

**关键点3️⃣：协程的核心能力：挂起与恢复**

- 当任务 遇到 IO 操作 时：任务会被挂起。

- 当 IO 操作完成后：任务会被恢复执行。

**关键点4️⃣：协程依赖一个关键角色：事件循环**

- 事件循环负责：调度任务、判断是否该挂起、决定何时恢复执行，事件循环是协程系统的“大脑”

**关键点5️⃣：协程的目标是尽量减少线程切换**

- 在单线程场景下，最大化 CPU 利用率，特别适合 IO 密集型任务

## 2. 协程函数 vs 协程对象

- **协程函数(coroutine Function)**：使用『async关键字』修饰的函数，就是协程函数。

- **协程对象(coroutine Object)**：调用『协程函数』，就会得到『协程对象』。

注意：调用『协程函数』，并不会执行『协程函数』中的代码。

# 定义一个协程函数

async def work():
print('work开始')
print('work执行中......')
print('work结束')
return '工作结果'

# 调用协程函数，会得到协程对象

coroutine_object = work()

---

将协程对象交给asyncio.run()，asyncio.run()会将协程对象包装成一个任务交给事件循环。

# asyncio.run 方法做了3件事：

# 1.创建一个事件循环。

# 2.将收到的协程对象，包装成一个任务（task），交给事件循环。

# 3.启动事件循环。

# 注意：asyncio.run 会阻塞当前线程，直到任务执行完毕，并返回该任务 return 的最终结果。

result = asyncio.run(coroutine_object)
print(result)

---

## 3. await 关键字

await 关键有三个作用：

1. **挂起：**await 会暂停当前协程的执行。

2. **等待：**遇到 await 关键字，事件循环会立即安排 await 后面的对象去执行，并等待该对象执行完成，并且可以拿到执行结果。

**💡关键点：**在执行 await 后面的对象时，会出现两种情况:

- **情况一**：如果在执行该对象中的代码时，遇到了【await I/O操作】（需要等待外部资源返回结果的操作）例如：网络请求、文件读写等，那 CPU 的控制权就会交给事件循环。事件循环会去调度循环中的其他任务（如果有的话）。

- **情况二：**如果该对象中的代码，不包含任何【await I/O操作】。例如：print打印、数学计算、逻辑计算等。此时事件循环拿不到 CPU 控制权，无法调度循环中的其他任务，不会发生任务切换。

3. **恢复：**当 await 后的对象执行完毕，事件循环会恢复之前被挂起的协程，该协程会从当时挂起的位置继续执行，并拿到返回值。

**🚨注意**：await 后面只能写『可等待对象』，常见可等待对象有：协程对象、Future对象、Task对象。

import asyncio

async def work():
print('work开始')
print('work执行中......') # await去等待一个协程对象（靠asyncio.sleep方法，返回一个协程对象）
res = await asyncio.sleep(2)
print(res)
print('work结束')
return '工作结果'

async def main():
print('main开始') # await去等待一个协程对象（靠自己去编写协程函数，随后调用该函数来得到协程对象）
res = await work()
print(res)
print('main结束')
return 'main的返回值'

result = asyncio.run(main())
print(result)

---

## 4. 多个任务同步执行

使用 await 实现多个任务同步执行

import asyncio
import time

# 定义一个协程函数

async def work(n, delay):
print(f'work{n}开始')
print(f'work{n}执行中......') # 模拟一个IO等待
await asyncio.sleep(delay)
print(f'work{n}结束')
return f'work{n}的返回值'

async def main():
print('main开始')
start = time.time()

    # 调用三次work函数，分别得到三个协程对象
    coroutine1 = work(1, 2)
    coroutine2 = work(2, 2)
    coroutine3 = work(3, 2)

    # 此处会等待coroutine1执行完成
    res1 = await coroutine1
    print(res1)

    # 等待上面的coroutine1完成后，再等待coroutine2完成
    res2 = await coroutine2
    print(res2)

    # 等待上面的coroutine2完成后，再等待coroutine3完成
    res3 = await coroutine3
    print(res3)

    print('main结束', time.time() - start)
    return '我是main的返回值'

# 将协程对象交给事件循环

result = asyncio.run(main())
print(result)

---

## 5. 多个任务异步执行

使用asyncio.create_task()方法向事件循环中添加任务，从而实现多个任务异步执行。

import asyncio
import time

# 定义一个协程函数

async def work(n, delay):
print(f'work{n}开始')
print(f'work{n}执行中......') # 模拟一个IO等待
await asyncio.sleep(delay)
print(f'work{n}结束')
return f'work{n}的返回值'

async def main():
print('main开始')
start = time.time()

    # asyncio.create_task 会把一个协程对象包装成一个可被事件循环调度的任务，并注册到事件循环中
    task1 = asyncio.create_task(work(1, 2))
    task2 = asyncio.create_task(work(2, 2))
    task3 = asyncio.create_task(work(3, 2))

    # 此处会等待task1执行完成
    res1 = await task1
    print(res1)

    # 等待上面的task1完成后，再等待task2完成
    res2 = await task2
    print(res2)

    # 等待上面的task2完成后，再等待task3完成
    res3 = await task3
    print(res3)

    print('main结束', time.time() - start)
    return '我是main的返回值'

# 将协程对象交给事件循环

result = asyncio.run(main())
print(result)

---

## 6. asyncio.gather

asyncio.gather方法可以把多个协程对象丢给事件循环，并在全部执行完后，一次性拿到所有结果。

import asyncio
import time

# 定义一个协程函数

async def work(n, delay):
print(f'work{n}开始')
print(f'work{n}执行中......') # 模拟一个IO等待
await asyncio.sleep(delay)
print(f'work{n}结束')
return f'work{n}的返回值'

async def main():
print('main开始')
start = time.time()

    # 把多个协程对象同时丢给事件循环，并在全部执行完后，一次性拿到所有结果。
    result = await asyncio.gather(work(1, 2), work(2, 2), work(3, 2))
    print(result)

    print('main结束', time.time() - start)
    return '我是main的返回值'

# 将协程对象交给事件循环

result = asyncio.run(main())
print(result)

---

## 7. 下载图片案例

1️⃣使用传统方式下载图片：

如下代码的特点：图片是一张一张下载的，当前图片没有下载完成，后一张图片的下载就不能开始，这属于典型的同步下载。

import requests

def download_picture(url):
print(f'开始下载：{url}') # 发送网络请求，获取这张图片
response = requests.get(url)
print('下载完毕') # 保存图片到本地
with open(url[-10:], 'wb') as file:
file.write(response.content)

def main():
url_list = [
'https://n.sinaimg.cn/spider20260129/217/w600h417/20260129/3e26-917ee55a8a42b8626807c332c24981de.png',
'https://n.sinaimg.cn/finance/transform/97/w630h267/20260129/97c4-b211cc51784830f09ee19e450475c93b.png',
'https://n.sinaimg.cn/spider20260129/539/w1439h700/20260129/e09a-cc2ca319e00f701ccfca3ebc62aa8772.png'
]
for url in url_list:
download_picture(url)

main()

---

2️⃣使用协程方式下载图：

如下代码的特点：多张图片会几乎同时发起下载请求，当某一张图片在等待网络数据返回时，其它图片的下载任务并不会被阻塞，而是可以继续执行，这属于典型的协程并发下载。

import aiohttp
import asyncio

async def download_picture(session, url):
print(f'开始下载：{url}') # 发送网络请求，获取这张图片，请求发出去后，要等待服务器把数据返回，等的这段时间就是IO等待
response = await session.get(url) # 等待数据（图片数据可能分多次传输，需要等待数据全部读完，等的这段时间也是IO等待）
content = await response.read()
print('下载完毕') # 保存图片到本地
with open(url[-10:], 'wb') as file:
file.write(content) # 释放连接资源（告诉 aiohttp，这个连接我不用了，你可以回收了）
await response.release()

async def main():
url_list = [
'https://n.sinaimg.cn/spider20260129/217/w600h417/20260129/3e26-917ee55a8a42b8626807c332c24981de.png',
'https://n.sinaimg.cn/finance/transform/97/w630h267/20260129/97c4-b211cc51784830f09ee19e450475c93b.png',
'https://n.sinaimg.cn/spider20260129/539/w1439h700/20260129/e09a-cc2ca319e00f701ccfca3ebc62aa8772.png'
] # 创建会话对象（发请求的工具）
session = aiohttp.ClientSession() # 创建多个协程对象
coroutine_list = [download_picture(session, url) for url in url_list] # 将多个协程对象交给事件循环
await asyncio.gather(\*coroutine_list) # 关闭会话
await session.close()

asyncio.run(main())

---

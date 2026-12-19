# Java 抽象类

## 一、抽象类与抽象方法的关系

### 1. 概念

**抽象类**：用 `abstract` 修饰、不能直接实例化的类，用于表达 `不完整的基类` 或 `共享实现 + 扩展点`。

**抽象方法**：只有方法声明、没有方法体，必须由非抽象子类实现的方法。

```java
abstract class 父类 {
    public abstract void doSomething();
}
```

### 2. 关系

| 规则                       | 说明                            |
| -------------------------- | ------------------------------- |
| 含抽象方法的类必须是抽象类 | 否则编译报错                    |
| 抽象类可以没有抽象方法     | 用于阻止实例化、共享基类逻辑    |
| 子类必须实现全部抽象方法   | 否则子类也必须声明为 `abstract` |
| 抽象方法不能有方法体       | 只定义契约                      |
| 抽象类不能实例化           | 但可以声明引用指向子类对象      |

关系图：

```text
抽象类
├── 可以有抽象方法：只声明，子类实现
├── 可以有具体方法：共享实现
├── 可以有字段和构造器：共享状态
└── 不能直接 new，只能通过子类使用
```

---

## 二、抽象类语法与规则

### 1. 基本语法

```java
abstract class AbstractService {

    protected String name;

    public AbstractService(String name) {
        this.name = name;
    }

    // 具体方法：公共逻辑
    public void execute() {
        validate();
        doExecute();
        log();
    }

    // 抽象方法：子类必须实现
    protected abstract void doExecute();

    private void validate() {
        // 公共校验
    }

    private void log() {
        // 公共日志
    }
}
```

子类：

```java
class UserService extends AbstractService {

    public UserService() {
        super("userService");
    }

    @Override
    protected void doExecute() {
        System.out.println("执行用户服务逻辑");
    }
}
```

调用：

```java
AbstractService service = new UserService();
service.execute();
```

---

### 2. 抽象类规则表

| 项目           | 规则                                                          |
| -------------- | ------------------------------------------------------------- |
| 修饰符         | `abstract class`                                              |
| 实例化         | 不能直接 `new` 抽象类                                         |
| 引用           | 可以声明抽象类引用，指向子类对象                              |
| 构造器         | 可以有构造器，供子类通过 `super()` 调用                       |
| 字段           | 可以有实例字段、静态字段、常量                                |
| 方法           | 可以有抽象方法、具体方法、静态方法、`final` 具体方法          |
| 初始化块       | 可以有实例初始化块、静态初始化块                              |
| 继承           | 类只能单继承                                                  |
| 接口           | 抽象类可以实现多个接口                                        |
| 与 `final`     | 不能同时使用 `abstract final class`                           |
| 抽象方法修饰符 | 不能是 `private`、`static`、`final`、`native`、`synchronized` |
| 子类要求       | 非抽象子类必须实现所有抽象方法                                |

### 3. 为什么抽象方法不能加某些修饰符

| 修饰符         | 不能用的原因                                              |
| -------------- | --------------------------------------------------------- |
| `private`      | 子类无法访问，无法实现                                    |
| `static`       | 静态方法不参与实例多态，不能强制子类覆盖                  |
| `final`        | `final` 方法不能被覆盖，与抽象方法矛盾                    |
| `native`       | 抽象方法没有方法体，`native` 也不是 Java 实现体，语义冲突 |
| `synchronized` | 同步需要方法体，抽象方法没有方法体                        |

---

## 三、抽象类可以包含什么

抽象类不等于“只有抽象方法”，它可以包含很多内容：

```java
abstract class AbstractRepository<T> {

    protected final String tableName;

    public AbstractRepository(String tableName) {
        this.tableName = tableName;
    }

    // 抽象方法：子类实现
    public abstract T findById(Long id);

    // 具体方法：共享实现
    public void save(T entity) {
        System.out.println("保存到 " + tableName);
    }

    // 钩子方法：可选覆盖
    protected void beforeSave(T entity) {
    }

    // 静态方法
    public static void printVersion() {
        System.out.println("v1.0");
    }

    // final 具体方法：防止子类破坏关键逻辑
    public final void checkTable() {
        if (tableName == null || tableName.isBlank()) {
            throw new IllegalStateException("tableName 不能为空");
        }
    }
}
```

总结：

| 成员             | 是否可以有 |
| ---------------- | ---------- |
| 抽象方法         | 可以       |
| 具体方法         | 可以       |
| 构造器           | 可以       |
| 实例字段         | 可以       |
| 静态字段/方法    | 可以       |
| `final` 具体方法 | 可以       |
| `protected` 成员 | 可以       |
| 初始化块         | 可以       |
| 直接实例化       | 不可以     |

---

## 四、抽象类典型使用场景

### 1. 模板方法模式：固定流程，开放步骤

父类控制流程，子类实现变化点。

```java
abstract class DataExporter {

    public final void export() {
        prepare();
        fetchData();
        writeFile();
        cleanup();
    }

    protected abstract void fetchData();
    protected abstract void writeFile();

    protected void prepare() {
        System.out.println("准备导出");
    }

    protected void cleanup() {
        System.out.println("清理资源");
    }
}
```

适用：

- 导入导出；
- 审批流程；
- 任务执行流程；
- 生命周期流程；
- 框架模板类。

设计要点：

- 模板方法通常加 `final`，防止子类破坏流程；
- 可变步骤声明为抽象方法；
- 可选步骤用钩子方法，给空默认实现。

---

### 2. 共享状态和公共逻辑，差异行为交给子类

多个子类共享字段、构造器、公共方法，但关键行为不同。

```java
abstract class Payment {

    protected final String orderId;

    public Payment(String orderId) {
        this.orderId = orderId;
    }

    public void pay(BigDecimal amount) {
        validate(amount);
        doPay(amount);
        recordLog();
    }

    protected abstract void doPay(BigDecimal amount);

    private void validate(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("金额不合法");
        }
    }

    private void recordLog() {
        System.out.println("记录支付日志: " + orderId);
    }
}
```

适用：

- 支付方式；
- 消息发送渠道；
- 存储实现；
- 解析器；
- 计算器；
- 不同业务类型的处理器。

---

### 3. 强制子类遵守契约

父类没有合理默认实现时，用抽象方法强制子类实现。

```java
abstract class Shape {
    public abstract double area();
}

class Circle extends Shape {
    private final double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}
```

适用：

- `Shape.area()`；
- `Parser.parse()`；
- `Handler.handle()`；
- `Validator.validate()`。

---

### 4. 框架或库的扩展点

框架定义抽象基类，业务代码继承并实现扩展方法。

```java
abstract class AbstractTask {

    public final void run() {
        before();
        execute();
        after();
    }

    protected abstract void execute();

    protected void before() {
    }

    protected void after() {
    }
}
```

适用：

- 框架扩展点；
- 插件机制；
- SDK 模板类；
- 批处理任务；
- 生命周期回调。

---

### 5. 抽象类实现接口的一部分，剩余方法留给子类

```java
interface Repository<T> {
    void save(T t);
    T findById(Long id);
}

abstract class AbstractRepository<T> implements Repository<T> {

    @Override
    public void save(T t) {
        System.out.println("通用保存逻辑");
    }

    // findById 仍为抽象方法，由子类实现
    @Override
    public abstract T findById(Long id);
}
```

适用：

- 多个子类共享一部分接口实现；
- 另一部分差异较大；
- 既想定义契约，又想复用代码。

---

### 6. 配合多态、工厂、策略

```java
abstract class Notifier {
    public abstract void send(String message);
}

class EmailNotifier extends Notifier {
    @Override
    public void send(String message) {
        System.out.println("邮件发送: " + message);
    }
}

class SmsNotifier extends Notifier {
    @Override
    public void send(String message) {
        System.out.println("短信发送: " + message);
    }
}
```

调用方面向抽象父类：

```java
Notifier notifier = new EmailNotifier();
notifier.send("hello");
```

适用：

- 策略模式；
- 工厂创建不同实现；
- 依赖注入多实现；
- 运行时切换行为。

---

## 五、实战案例：订单报表导出

### 1. 业务背景

系统需要把订单列表导出为不同格式：CSV、JSON，以后可能扩展 PDF、Excel。

导出流程固定：

```text
校验数据 → 按格式生成内容 → 写入文件
```

差异点：

- 按格式生成内容不同；
- 文件扩展名不同。

公共点：

- 校验数据；
- 写文件流程。

适合用“抽象类 + 抽象方法”。

---

### 2. 类设计

```text
AbstractReportExporter        // 抽象父类，固定导出流程
├── CsvReportExporter         // CSV 实现
└── JsonReportExporter        // JSON 实现
```

父类职责：

- `export()`：模板方法，`final`，固定流程；
- `render()`：抽象方法，子类实现渲染逻辑；
- `extension()`：抽象方法，子类实现扩展名；
- `validate()`：公共校验逻辑。

---

### 3. 核心代码

```java
abstract class AbstractReportExporter {

    // 模板方法：固定导出流程
    public final void export(List<Order> orders, Path path) throws IOException {
        validate(orders);
        String content = render(orders);
        Files.writeString(path, content, StandardCharsets.UTF_8);
        System.out.println("导出完成: " + path + "，格式: " + extension());
    }

    // 抽象方法：不同格式必须自己实现渲染逻辑
    protected abstract String render(List<Order> orders);

    // 抽象方法：不同格式的扩展名不同
    protected abstract String extension();

    // 公共校验逻辑
    private void validate(List<Order> orders) {
        if (orders == null || orders.isEmpty()) {
            throw new IllegalArgumentException("订单列表不能为空");
        }
    }
}
```

CSV 实现：

```java
class CsvReportExporter extends AbstractReportExporter {

    @Override
    protected String render(List<Order> orders) {
        StringBuilder sb = new StringBuilder();
        sb.append("id,customer,amount\n");
        for (Order o : orders) {
            sb.append(o.id).append(',')
              .append(o.customer).append(',')
              .append(o.amount).append('\n');
        }
        return sb.toString();
    }

    @Override
    protected String extension() {
        return "csv";
    }
}
```

JSON 实现：

```java
class JsonReportExporter extends AbstractReportExporter {

    @Override
    protected String render(List<Order> orders) {
        // 将订单列表渲染为 JSON 字符串
        return "...";
    }

    @Override
    protected String extension() {
        return "json";
    }
}
```

调用：

```java
AbstractReportExporter csvExporter = new CsvReportExporter();
csvExporter.export(orders, Path.of("orders.csv"));

AbstractReportExporter jsonExporter = new JsonReportExporter();
jsonExporter.export(orders, Path.of("orders.json"));
```

---

### 4. 抽象类在这个案例中的作用

父类知道导出必须包含：

1. 校验数据；
2. 渲染内容；
3. 确定扩展名；
4. 写文件。

但父类无法给出统一实现：

- CSV 输出逗号分隔文本；
- JSON 输出 JSON 数组；
- PDF 生成 PDF 内容。

所以：

```java
protected abstract String render(List<Order> orders);
protected abstract String extension();
```

作用：

- 编译器强制子类实现；
- 父类固定流程，子类只填细节；
- 新增格式只需新增子类；
- 调用方面向抽象父类，体现多态。

---

### 5. 扩展新格式

新增 PDF 导出，只需新增子类：

```java
class PdfReportExporter extends AbstractReportExporter {

    @Override
    protected String render(List<Order> orders) {
        return "PDF内容: " + orders.size() + " 条订单";
    }

    @Override
    protected String extension() {
        return "pdf";
    }
}
```

调用：

```java
AbstractReportExporter exporter = new PdfReportExporter();
exporter.export(orders, Path.of("orders.pdf"));
```

原有 CSV、JSON 代码和导出流程不需要修改。

---

## 六、抽象类 vs 接口

| 维度     | 抽象类                                         | 接口                                   |
| -------- | ---------------------------------------------- | -------------------------------------- |
| 设计语义 | `is-a`，是什么                                 | `can-do`，能做什么                     |
| 实例化   | 不能直接实例化                                 | 不能直接实例化                         |
| 构造器   | 可以有                                         | 不能有构造器                           |
| 字段     | 可以有实例字段、静态字段、常量                 | 字段默认 `public static final`         |
| 方法     | 抽象方法、具体方法、静态方法、`final` 具体方法 | 抽象方法、默认方法、静态方法、私有方法 |
| 多继承   | 类只能单继承                                   | 接口可以多实现                         |
| 访问修饰 | 可用 `public`、`protected`、包级私有           | 方法默认 `public`                      |
| 共享实现 | 适合共享状态和流程                             | 适合定义能力契约                       |
| 扩展点   | 适合模板方法、框架基类                         | 适合策略、能力组合、解耦               |
| 典型场景 | 模板方法、基类复用、部分实现接口               | 纯契约、多实现、能力组合               |

选择建议：

| 需求                                       | 选择                             |
| ------------------------------------------ | -------------------------------- |
| 需要共享字段、构造器、部分实现、受保护方法 | 抽象类 + 抽象方法                |
| 纯契约、多实现、能力组合                   | 接口                             |
| 既要共享实现又要定义扩展点                 | 抽象类实现接口，保留部分抽象方法 |
| 需要多继承能力组合                         | 接口                             |
| 需要固定流程 + 变化步骤                    | 抽象类 + 模板方法                |

---

## 七、什么时候不该用抽象类

| 情况                           | 更合适做法                               |
| ------------------------------ | ---------------------------------------- |
| 有合理默认实现                 | 用具体方法，不要强制所有子类重复实现     |
| 纯能力契约、没有共享状态和实现 | 优先用接口                               |
| 只有一个实现且无扩展预期       | 直接写具体类，避免过度抽象               |
| 可选扩展点                     | 用钩子方法，给空默认实现，而不是抽象方法 |
| 只是想工具方法复用             | 用工具类或组合，不要硬造继承层次         |
| 子类之间没有 `is-a` 关系       | 不要用抽象类强行继承                     |

记忆：

- 抽象方法 = **必须实现**；
- 钩子方法 = **可选择覆盖**；
- 抽象类 = **共享实现 + 扩展点**；
- 接口 = **能力契约 + 多实现**。

---

## 八、抽象类设计建议

1. **抽象方法最小化**  
   只把真正必须由子类实现的行为声明为抽象方法。

2. **模板方法加 `final`**  
   固定流程不允许子类破坏。

3. **可选扩展点用钩子方法**  
   给空默认实现，而不是抽象方法。

4. **抽象类层次不要太深**  
   继承层次过深会增加理解和维护成本。

5. **`protected` 成员谨慎使用**  
   暴露给子类的成员会成为继承契约的一部分。

6. **优先组合，谨慎继承**  
   抽象类适合真正的 `is-a` 和共享流程，不要为了复用代码强行继承。

7. **抽象类不是工具类**  
   工具方法优先用静态工具类或组合。

8. **接口 + 抽象类可组合使用**  
   接口定义契约，抽象类提供部分实现。

---

## 九、常见误区

| 误区                         | 正确理解                                         |
| ---------------------------- | ------------------------------------------------ |
| 抽象类不能有构造器           | 可以有构造器，供子类 `super()` 调用              |
| 抽象类一定包含抽象方法       | 不一定，可以没有抽象方法                         |
| 抽象方法可以是 `private`     | 不可以，子类无法实现                             |
| 抽象方法可以是 `static`      | 不可以，静态方法不参与实例多态                   |
| 抽象方法可以是 `final`       | 不可以，`final` 方法不能被覆盖                   |
| 抽象类可以加 `final`         | 不可以，`abstract final class` 矛盾              |
| 子类只实现部分抽象方法也可以 | 非抽象子类必须实现全部抽象方法，否则子类也要抽象 |
| 抽象类就是接口的替代品       | 两者语义和适用场景不同                           |
| 抽象类不能有 `main` 方法     | 可以有静态 `main` 方法，但抽象类本身不能实例化   |

---

## 十、总结口诀

> **父类定流程，子类填细节；**  
> **必须实现用抽象，可选覆盖用钩子；**  
> **共享实现选抽象类，纯契约选接口；**  
> **抽象类管 `is-a`，接口管 `can-do`。**

一句话总结：

> **抽象类用于表达“不完整的基类”：它可以共享状态、构造器、公共逻辑和固定流程，同时通过抽象方法强制子类实现差异行为；适合模板方法、框架扩展点、部分接口实现和多态策略场景。**

![在访问模式菜单中选择自动审查，以及被它拒绝的调用等待审批](preview.zh.svg)

## 传输层失败

当审查模型本身不可达（`AggregateError (ETIMEDOUT)`、`TRANSPORT: Connection error`、连接被拒、DNS 失败）时，Auto 审查会退避重试两次，然后询问你是否允许该调用。工具主体不会被静默跳过。非传输层的审查失败（解析、schema、中止）仍走原有的拒绝路径。

这覆盖了会话模型正常、但审查请求在 IPv6 + IPv4 Happy Eyeballs 上超时的情况。

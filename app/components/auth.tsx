import styles from "./auth.module.scss";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Path } from "../constant";
import { useAccessStore } from "../store";
import BotIcon from "../icons/bot.svg";

export function AuthPage() {
  return <LoginPage />;
}

export function LoginPage() {
  const navigate = useNavigate();
  const accessStore = useAccessStore();
  
  // 测试用固定账号
  const TEST_USER = {
    username: "test",
    password: "password"
  };
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    // 验证用户名密码
    if (!username || !password) {
      alert("请输入用户名和密码");
      return;
    }
    
    // 检查是否匹配测试账号
    if (username !== TEST_USER.username || password !== TEST_USER.password) {
      alert("用户名或密码错误\n\n测试账号：\n用户名: test\n密码: password");
      return;
    }
    
    setIsLoading(true);
    
    // 模拟登录API调用
    setTimeout(() => {
      setIsLoading(false);
      
      // 设置登录状态
      accessStore.update((access) => {
        access.openaiApiKey = "dummy-token-" + username;
        return access;
      });
      
      // 登录成功后跳转到聊天页面
      navigate(Path.Chat);
    }, 1500);
  };

  return (
    <div className={styles["login-page"]}>
      <div className={styles["login-container"]}>
        <div className={styles["login-content"]}>
          {/* Logo */}
          <div className={styles["login-logo"]}>
            <BotIcon className={styles["login-bot-icon"]} />
          </div>
          
          {/* App Name */}
          <div className={styles["login-app-name"]}>企联 AI</div>
          <div className={styles["login-app-desc"]}>高性能企业AI对话应用</div>
          
          {/* Username Input */}
          <div className={styles["login-input-group"]}>
            <input
              type="text"
              className={styles["login-input"]}
              placeholder="请输入用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          
          {/* Password Input */}
          <div className={styles["login-input-group"]}>
            <input
              type="password"
              className={styles["login-input"]}
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          {/* Login Button */}
          <button
            className={styles["login-submit"]}
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? "登录中..." : "登录"}
          </button>
          
          {/* Test Account Info */}
          <div className={styles["login-test-account"]}>
            测试账号：<br />
            <strong>用户名: test</strong><br />
            <strong>密码: password</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

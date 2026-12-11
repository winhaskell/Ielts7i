document.addEventListener("DOMContentLoaded", () => {
  // 读取本地存储的已完成题目 ID 集合
  const completedIds = new Set(JSON.parse(localStorage.getItem("ielts_completed") || "[]"));
  let currentFilter = "all";

  // 1. 初始化倒计时
  function initCountdown() {
    const target = new Date(IELTS_DATA.targetExamDate).getTime();
    const now = new Date().getTime();
    const diffDays = Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
    const countdownEl = document.getElementById("countdown");
    if (countdownEl) {
      countdownEl.innerHTML = `距目标考试还有: <strong>${diffDays}</strong> 天`;
    }
  }

  // 2. 顶部导航栏视图切换（挂载到全局以便首页按钮调用）
  window.switchTab = function (targetId) {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === targetId);
    });
    document.querySelectorAll(".view").forEach(view => {
      view.classList.toggle("active", view.id === targetId);
    });
  };

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.target));
  });

  // 3. 渲染筛选按钮组
  function renderFilters() {
    const filterContainer = document.getElementById("recent-filters");
    if (!filterContainer) return;

    const categories = [
      { key: "all", label: "全部科目" },
      { key: "listening", label: "听力" },
      { key: "reading", label: "阅读" },
      { key: "writing", label: "写作" },
      { key: "speaking", label: "口语" }
    ];

    filterContainer.innerHTML = categories.map(cat => `
      <button class="filter-chip ${currentFilter === cat.key ? "active" : ""}" data-cat="${cat.key}">
        ${cat.label}
      </button>
    `).join("");

    filterContainer.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        currentFilter = chip.dataset.cat;
        renderFilters();
        renderTopicCards("recent-list", IELTS_DATA.recentTopics, true);
      });
    });
  }

  // 4. 通用考题卡片渲染函数
  function renderTopicCards(containerId, topics, applyFilter = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const filtered = applyFilter && currentFilter !== "all"
      ? topics.filter(t => t.category === currentFilter)
      : topics;

    container.innerHTML = filtered.map(item => {
      const isDone = completedIds.has(item.id);
      return `
        <article class="topic-card">
          <div>
            <div class="card-meta">
              <span class="badge ${item.category}">${item.categoryLabel}</span>
              <span class="card-date">${item.date}</span>
            </div>
            <h3 class="card-title" style="margin-top: 12px;">${item.title}</h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 8px;">💡 ${item.tip}</p>
          </div>
          <div class="card-footer">
            <span style="font-size: 0.8rem; color: var(--text-light);">ID: ${item.id}</span>
            <button class="status-toggle ${isDone ? "done" : ""}" data-id="${item.id}">
              ${isDone ? "✓ 已掌握" : "标记为已练"}
            </button>
          </div>
        </article>
      `;
    }).join("");

    // 绑定打卡状态切换事件
    container.querySelectorAll(".status-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (completedIds.has(id)) {
          completedIds.delete(id);
        } else {
          completedIds.add(id);
        }
        localStorage.setItem("ielts_completed", JSON.stringify([...completedIds]));
        renderTopicCards(containerId, topics, applyFilter);
      });
    });
  }

  // 5. 渲染预约老师模块
  function renderTutors() {
    const container = document.getElementById("tutor-list");
    if (!container) return;

    container.innerHTML = IELTS_DATA.tutors.map(tutor => `
      <div class="tutor-card">
        <img src="${tutor.avatar}" alt="${tutor.name}" class="tutor-avatar" onerror="this.src='https://ui-avatars.com{encodeURIComponent(tutor.name)}&background=1e3a8a&color=fff'">
        <h3>${tutor.name}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted);">${tutor.role}</p>
        <div class="tutor-specialty">${tutor.specialty}</div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 12px;">
          ${tutor.slots.map(slot => `
            <button class="filter-chip book-slot-btn" data-tutor="${tutor.name}" data-slot="${slot}">
              📅 ${slot}
            </button>
          `).join("")}
        </div>
      </div>
    `).join("");

    // 绑定预约点击交互
    container.querySelectorAll(".book-slot-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const { tutor, slot } = btn.dataset;
        const note = prompt(`正在预约【${tutor}】的 ${slot} 时段。\n请输入你的备考备注（如：批改 Task 2 大作文 / 口语 Part 2 模考）：`);
        if (note !== null) {
          alert(`✅ 预约成功！\n导师：${tutor}\n时间：${slot}\n备注：${note || "常规 1对1 辅导"}\n（已自动记录到本地备考日程）`);
        }
      });
    });
  }

  // 启动所有模块
  initCountdown();
  renderFilters();
  renderTopicCards("recent-list", IELTS_DATA.recentTopics, true);
  renderTopicCards("forecast-list", IELTS_DATA.forecastTopics, false);
  renderTutors();
});


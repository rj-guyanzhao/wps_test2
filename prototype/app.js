const menuItems = document.querySelectorAll('.menu-item');
const views = document.querySelectorAll('.view');
const pageTitle = document.getElementById('pageTitle');
const pageDesc = document.getElementById('pageDesc');

const viewMeta = {
  home: {
    title: '平台首页',
    desc: '第一阶段能力平台交互原型在线预览'
  },
  market: {
    title: '能力市场',
    desc: '浏览 API、Agent、Tool 等首期纳管能力'
  },
  detail: {
    title: '能力详情',
    desc: '查看能力说明、调用方式、输入输出与运行状态'
  },
  apply: {
    title: '能力申请',
    desc: '填写申请信息并进入统一审批流程'
  },
  provider: {
    title: '提供方接入',
    desc: '能力提供团队可通过标准化方式完成接入与发布'
  },
  admin: {
    title: '管理后台',
    desc: '查看平台治理、待办事项与运行状态总览'
  }
};

function switchView(viewName) {
  menuItems.forEach(item => {
    item.classList.toggle('active', item.dataset.view === viewName);
  });

  views.forEach(view => {
    view.classList.toggle('active', view.id === `view-${viewName}`);
  });

  const meta = viewMeta[viewName];
  if (meta) {
    pageTitle.textContent = meta.title;
    pageDesc.textContent = meta.desc;
  }
}

menuItems.forEach(item => {
  item.addEventListener('click', () => switchView(item.dataset.view));
});

document.querySelectorAll('[data-goto]').forEach(el => {
  el.addEventListener('click', () => {
    switchView(el.dataset.goto);
  });
});

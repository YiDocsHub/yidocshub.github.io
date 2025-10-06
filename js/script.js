// DOM元素引用
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menu-toggle');
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const navLinks = document.querySelectorAll('.nav-link');
const searchInput = document.getElementById('search-input');

// 移动端菜单切换
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

// 高亮当前导航项
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  
  // 高亮侧边栏链接
  sidebarLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    
    // 简单的匹配逻辑，实际项目中可以根据需要优化
    if (currentPath.endsWith(linkPath) || 
        (linkPath === '/' && currentPath === '/') ||
        (currentPath.startsWith(linkPath) && linkPath !== '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// 初始化页面
function init() {
  // 高亮当前链接
  highlightActiveLink();
  
  // 为链接添加点击事件
  document.querySelectorAll('a[href^="/"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // 如果是同一页面的锚点链接，不做处理
      if (href.startsWith('#')) {
        return;
      }
      
      // 在移动设备上点击导航链接后关闭菜单
      if (window.innerWidth <= 768 && sidebar) {
        sidebar.classList.remove('active');
      }
    });
  });
  
  // 添加搜索功能
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        search();
      }
    });
  }
}

// 搜索功能（简化版）
function search() {
  if (!searchInput) return;
  
  const searchTerm = searchInput.value.toLowerCase().trim();
  if (!searchTerm) return;
  
  // 简单的页面内搜索实现
  const content = document.querySelector('.markdown-section');
  if (!content) return;
  
  const text = content.textContent.toLowerCase();
  if (text.includes(searchTerm)) {
    // 滚动到内容区域
    content.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // 可以在这里添加高亮逻辑
    highlightText(content, searchTerm);
  } else {
    alert('未找到匹配的内容');
  }
}

// 高亮文本（简化版）
function highlightText(element, searchTerm) {
  // 实际项目中可以使用更复杂的高亮库
  const originalHTML = element.innerHTML;
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  const highlightedHTML = originalHTML.replace(regex, '<mark>$1</mark>');
  element.innerHTML = highlightedHTML;
  
  // 3秒后移除高亮
  setTimeout(() => {
    element.innerHTML = originalHTML;
  }, 3000);
}

// 页面加载完成后初始化
window.addEventListener('load', init);

// 监听popstate事件（浏览器前进后退）
window.addEventListener('popstate', highlightActiveLink);
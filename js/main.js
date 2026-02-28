// tc-car 车辆管理系统交互

document.addEventListener('DOMContentLoaded', function() {
    // Tab 切换功能
    const tabItems = document.querySelectorAll('.tab-item');
    
    tabItems.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有 active 类
            tabItems.forEach(t => t.classList.remove('active'));
            // 添加 active 类到当前 tab
            this.classList.add('active');
            
            // 这里可以添加切换数据的功能
            console.log('切换到:', this.textContent);
        });
    });
    
    // 搜索功能
    const searchInput = document.querySelector('.search-box input');
    
    searchInput.addEventListener('input', function(e) {
        const keyword = e.target.value.trim().toLowerCase();
        const cards = document.querySelectorAll('.vehicle-card');
        
        cards.forEach(card => {
            const plateNumbers = card.querySelectorAll('.plate-number');
            const schoolName = card.querySelector('.school-name').textContent;
            
            let hasMatch = false;
            
            // 搜索车牌号
            plateNumbers.forEach(plate => {
                if (plate.textContent.toLowerCase().includes(keyword)) {
                    hasMatch = true;
                }
            });
            
            // 搜索学校名称
            if (schoolName.toLowerCase().includes(keyword)) {
                hasMatch = true;
            }
            
            // 显示/隐藏卡片
            if (keyword === '' || hasMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
    
    // 值班电话按钮
    const phoneBtn = document.querySelector('.btn-phone');
    
    phoneBtn.addEventListener('click', function() {
        // 模拟拨打电话
        alert('值班电话: 400-888-8888');
    });
    
    // 车牌点击事件
    const plateItems = document.querySelectorAll('.plate-item');
    
    plateItems.forEach(plate => {
        plate.addEventListener('click', function() {
            const plateNumber = this.querySelector('.plate-number').textContent;
            const plateType = this.querySelector('.plate-type').textContent;
            
            console.log('选中车辆:', plateNumber, plateType);
            // 可以添加更多交互，如显示车辆详情
        });
    });
    
    // 更新时间
    function updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        const timeElement = document.querySelector('.status-bar .time');
        if (timeElement) {
            timeElement.textContent = `${hours}:${minutes}`;
        }
    }
    
    // 初始化时间并每分钟更新
    updateTime();
    setInterval(updateTime, 60000);
    
    console.log('tc-car 车辆管理系统已加载');
});
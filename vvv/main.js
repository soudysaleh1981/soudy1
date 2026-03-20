// js/main.js - البيئة البصرية
// الملف الرئيسي لإدارة التقدم والتفاعل

// مفتاح التخزين المحلي (مختلف عن البيئة السردية)
const STORAGE_KEY = 'visual_env_progress';

// تهيئة التقدم عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeProgress();
    renderSkillsGrid();
    updateStats();
    setupEventListeners();
});

// تهيئة التقدم
function initializeProgress() {
    let progress = localStorage.getItem(STORAGE_KEY);
    
    if (!progress) {
        // إذا لم يكن هناك تقدم سابق، أنشئ تقدم جديد
        progress = {
            completedSkills: [],
            lastSkill: 0,
            lastVisit: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
}

// الحصول على التقدم الحالي
function getProgress() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completedSkills: [], lastSkill: 0 };
}

// حفظ التقدم
function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// تحديث الإحصائيات
function updateStats() {
    const progress = getProgress();
    const completedCount = progress.completedSkills.length;
    const totalSkills = 36;
    const percent = Math.round((completedCount / totalSkills) * 100);
    const remaining = totalSkills - completedCount;
    
    // تحديث العناصر في الصفحة
    document.getElementById('completedCount').textContent = completedCount;
    document.getElementById('progressPercent').textContent = percent + '%';
    document.getElementById('remainingCount').textContent = remaining;
    document.getElementById('overallCompleted').textContent = completedCount;
    document.getElementById('overallProgressBar').style.width = percent + '%';
    document.getElementById('overallProgressBar').textContent = percent + '%';
    
    // آخر مهارة تمت
    const lastSkillElement = document.getElementById('lastSkill');
    if (progress.lastSkill > 0) {
        const lastSkill = getSkillById(progress.lastSkill);
        lastSkillElement.textContent = lastSkill ? `المهارة ${progress.lastSkill}` : '-';
    } else {
        lastSkillElement.textContent = '-';
    }
}

// عرض شبكة المهارات
function renderSkillsGrid() {
    const progress = getProgress();
    const completedSkills = progress.completedSkills || [];
    
    // عرض المهارات الأساسية
    renderSkillCategory('basicSkills', skillsData.basic, completedSkills);
    
    // عرض مهارات الصياغة
    renderSkillCategory('generationSkills', skillsData.generation, completedSkills);
    
    // عرض مهارات التقييم
    renderSkillCategory('analysisSkills', skillsData.analysis, completedSkills);
    
    // عرض مهارات التحسين
    renderSkillCategory('improvementSkills', skillsData.improvement, completedSkills);
}

// عرض فئة معينة من المهارات
function renderSkillCategory(containerId, skills, completedSkills) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    skills.forEach(skill => {
        const isCompleted = completedSkills.includes(skill.id);
        const isLocked = !isCompleted && skill.id > 1 && !completedSkills.includes(skill.id - 1) && skill.id !== 1;
        
        const card = document.createElement('div');
        card.className = `skill-card ${isLocked ? 'locked' : ''}`;
        if (!isLocked) {
            card.onclick = () => navigateToSkill(skill.id);
        }
        
        // تحديد حالة المهارة
        let statusClass = 'locked';
        let statusText = 'مغلقة';
        let statusIcon = '🔒';
        
        if (isCompleted) {
            statusClass = 'completed';
            statusText = 'مكتملة';
            statusIcon = '✅';
        } else if (skill.id === 1 || completedSkills.includes(skill.id - 1)) {
            statusClass = 'in-progress';
            statusText = 'متاحة';
            statusIcon = '🎬';
        }
        
        card.innerHTML = `
            <div class="skill-header">
                <span>المهارة ${skill.id}</span>
                <span class="skill-number">${skill.id}/36</span>
            </div>
            <div class="skill-body">
                <div class="skill-title">${skill.title}</div>
                <div class="skill-description" style="color: #7f8c8d; margin-bottom: 15px;">${skill.description}</div>
                <div class="skill-progress">
                    <div class="skill-progress-fill" style="width: ${isCompleted ? '100%' : '0%'}"></div>
                </div>
                <div class="skill-status">
                    <span class="status-badge ${statusClass}">${statusIcon} ${statusText}</span>
                    ${isLocked ? '<span class="lock-icon">🔒</span>' : ''}
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// الانتقال إلى مهارة
function navigateToSkill(skillId) {
    const progress = getProgress();
    const completedSkills = progress.completedSkills || [];
    
    // التحقق من أن المهارة متاحة (الأولى أو التي تسبقها مكتملة)
    if (skillId === 1 || completedSkills.includes(skillId - 1) || completedSkills.includes(skillId)) {
        const skill = getSkillById(skillId);
        if (skill) {
            window.location.href = skill.page;
        }
    } else {
        alert('يجب إكمال المهارة السابقة أولاً');
    }
}

// بدء التعلم من المهارة الأولى
function startLearning() {
    window.location.href = 'v01.html';
}

// تحديث تقدم المستخدم (يتم استدعاؤها من صفحات المهارات)
function updateProgress(skillId) {
    let progress = getProgress();
    
    if (!progress.completedSkills.includes(skillId)) {
        progress.completedSkills.push(skillId);
        progress.lastSkill = skillId;
        progress.lastVisit = new Date().toISOString();
        saveProgress(progress);
        
        // تحديث الإحصائيات إذا كنا في الصفحة الرئيسية
        if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
            updateStats();
            renderSkillsGrid();
        }
    }
}

// إعادة تعيين التقدم (للمشرف)
function resetProgress() {
    if (confirm('هل أنت متأكد من إعادة تعيين كل التقدم؟ هذا الإجراء لا يمكن التراجع عنه.')) {
        const progress = {
            completedSkills: [],
            lastSkill: 0,
            lastVisit: new Date().toISOString()
        };
        saveProgress(progress);
        updateStats();
        renderSkillsGrid();
        alert('تم إعادة تعيين التقدم بنجاح');
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // يمكن إضافة مستمعي أحداث إضافية هنا
}

// تصدير الدوال للاستخدام في الصفحات الأخرى
window.updateProgress = updateProgress;
window.getProgress = getProgress;
window.getSkillById = getSkillById;
window.getNextPage = getNextPage;
window.getPreviousPage = getPreviousPage;
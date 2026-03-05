import React from 'react';
import type { Category } from '../data/locations';

interface SidebarProps {
    activeCategories: Set<Category>;
    onToggleCategory: (category: Category) => void;
    isOpen: boolean;
    onClose: () => void;
}

const categoryConfig: { id: Category; label: string; color: string }[] = [
    { id: 'stigmatized', label: '事故物件・いわくつき', color: '#c62828' }, // Red
    { id: 'paranormal', label: '心霊現象・霊障', color: '#6a1b9a' }, // Purple
    { id: 'ruins', label: '廃墟', color: '#2e7d32' }, // Green
    { id: 'haunted-house', label: 'お化け屋敷・洋館', color: '#fbc02d' }, // Yellow
    { id: 'urban-legend', label: '都市伝説', color: '#1565c0' }, // Blue
];

const Sidebar: React.FC<SidebarProps> = ({ activeCategories, onToggleCategory, isOpen, onClose }) => {
    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <button className="mobile-close-btn" onClick={onClose}>✕ 閉じる</button>
                <div className="sidebar-header">
                    <h1 className="sidebar-logo">怪現彷徨</h1>
                    <p className="sidebar-desc">日本の恐怖スポット・いわくつき物件マップ</p>
                </div>

                <div className="sidebar-content">
                    <h2 className="filter-section-title">表示設定</h2>

                    <div className="filter-list">
                        {categoryConfig.map((cat) => (
                            <label key={cat.id} className="filter-item">
                                <input
                                    type="checkbox"
                                    className="filter-checkbox"
                                    checked={activeCategories.has(cat.id)}
                                    onChange={() => onToggleCategory(cat.id)}
                                />
                                <span className="filter-label">{cat.label}</span>
                                <div
                                    className="filter-color-indicator"
                                    style={{ backgroundColor: cat.color }}
                                ></div>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="footer">
                    <p>※掲載情報は都市伝説や噂を含みます。</p>
                    <p>実際の訪問によるトラブルの責任は負いかねます。</p>
                    <p style={{ marginTop: '12px' }}>
                        Created by <a href="https://x.com/ChoroUduki" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-red)', textDecoration: 'none' }}>@ChoroUduki</a>
                    </p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;

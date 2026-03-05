import React, { useState } from 'react';
import type { Location, Category } from '../data/locations';

interface SpotSubmissionFormProps {
    lat: number;
    lng: number;
    onSubmit: (location: Location) => void;
    onCancel: () => void;
}

const SpotSubmissionForm: React.FC<SpotSubmissionFormProps> = ({ lat, lng, onSubmit, onCancel }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<Category>('urban-legend');
    const [intensity, setIntensity] = useState<1 | 2 | 3 | 4 | 5>(3);
    const [sourceUrl, setSourceUrl] = useState('');
    const [sourceName, setSourceName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !description) return;

        const newLocation: Location = {
            id: `user-${Date.now()}`,
            name: `[投稿] ${name}`,
            description,
            lat,
            lng,
            category,
            intensity,
            sourceUrl: sourceUrl || undefined,
            sourceName: sourceName || 'ユーザー投稿',
        };

        onSubmit(newLocation);
    };

    return (
        <div className="submission-modal-overlay">
            <div className="submission-modal">
                <h2 className="modal-title">新規スポットの報告</h2>
                <p className="modal-coords">緯度: {lat.toFixed(4)}, 経度: {lng.toFixed(4)}</p>

                <form onSubmit={handleSubmit} className="submission-form">
                    <div className="form-group">
                        <label>名称 (必須)</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="例: 旧〇〇トンネル"
                            maxLength={50}
                        />
                    </div>

                    <div className="form-group">
                        <label>カテゴリー</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
                            <option value="stigmatized">事故物件・いわくつき</option>
                            <option value="paranormal">心霊現象・霊障</option>
                            <option value="ruins">廃墟</option>
                            <option value="haunted-house">お化け屋敷・洋館</option>
                            <option value="urban-legend">都市伝説</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>危険度 (1-5)</label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            value={intensity}
                            onChange={(e) => setIntensity(Number(e.target.value) as any)}
                        />
                        <div className="range-labels">
                            <span>1(少)</span>
                            <span>{intensity}</span>
                            <span>5(極)</span>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>詳細・噂 (必須)</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            placeholder="どのような噂や体験談がありますか？"
                            rows={4}
                            maxLength={300}
                        />
                    </div>

                    <div className="form-group">
                        <label>情報元 URL (任意)</label>
                        <input
                            type="url"
                            value={sourceUrl}
                            onChange={(e) => setSourceUrl(e.target.value)}
                            placeholder="https://..."
                        />
                    </div>

                    <div className="form-group">
                        <label>情報元 サイト名 (任意)</label>
                        <input
                            type="text"
                            value={sourceName}
                            onChange={(e) => setSourceName(e.target.value)}
                            placeholder="例: Wikipedia, YouTube"
                            maxLength={30}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={onCancel} className="btn-cancel">キャンセル</button>
                        <button type="submit" className="btn-submit">マップに登録 (ブラウザ保存)</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SpotSubmissionForm;

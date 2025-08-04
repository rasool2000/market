import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { showNotification } from '../utils/notifications';

const AdminView: React.FC = () => {
  const { storeAppearance, updateStoreAppearance } = useStore();
  const [activeTab, setActiveTab] = useState('appearance');

  return (
    <div>
      <h1>لوحة التحكم</h1>
      
      <button onClick={() => setActiveTab('appearance')}>المظهر</button>
      
      {activeTab === 'appearance' && (
        <div style={{padding: '20px', border: '1px solid #ccc', margin: '20px 0'}}>
          <h2>تخصيص المظهر</h2>
          
          <div style={{marginBottom: '15px'}}>
            <label>عنوان الصفحة:</label>
            <input 
              type="text" 
              value={storeAppearance.heroTitle || ''}
              onChange={(e) => updateStoreAppearance({heroTitle: e.target.value})}
              style={{width: '100%', padding: '5px', margin: '5px 0'}}
            />
          </div>
          
          <div style={{marginBottom: '15px'}}>
            <label>وصف الصفحة:</label>
            <textarea 
              value={storeAppearance.heroDescription || ''}
              onChange={(e) => updateStoreAppearance({heroDescription: e.target.value})}
              style={{width: '100%', padding: '5px', margin: '5px 0'}}
            />
          </div>
          
          <div style={{marginBottom: '15px'}}>
            <label>نص الزر:</label>
            <input 
              type="text" 
              value={storeAppearance.heroButtonText || ''}
              onChange={(e) => updateStoreAppearance({heroButtonText: e.target.value})}
              style={{width: '100%', padding: '5px', margin: '5px 0'}}
            />
          </div>
          
          <button onClick={() => showNotification('تم الحفظ', 'success')}>
            حفظ
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminView;
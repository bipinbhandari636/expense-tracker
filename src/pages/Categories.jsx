import { useState } from 'react';
import { toast } from 'react-toastify';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { useFinance } from '../context/AppProviders.jsx';

export default function Categories() {
  const { categories, createCategory, renameCategory, deleteCategory } = useFinance();
  const [name, setName] = useState('');
  const add = () => {
    if (!name.trim()) return toast.error('Category name is required.');
    createCategory(name);
    setName('');
  };
  return (
    <div className="page">
      <div className="page-header"><div><p>Organize spending</p><h1>Categories</h1></div></div>
      <Card hover={false}>
        <div className="inline-form"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category" /><Button icon={<FiPlus />} onClick={add}>Create</Button></div>
        <div className="category-grid">
          {categories.map((category) => <CategoryItem key={category} name={category} onRename={renameCategory} onDelete={deleteCategory} />)}
        </div>
      </Card>
    </div>
  );
}

function CategoryItem({ name, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  return (
    <div className="category-item">
      {editing ? <input value={value} onChange={(e) => setValue(e.target.value)} /> : <strong>{name}</strong>}
      <div>
        {editing ? <Button variant="ghost" onClick={() => { onRename(name, value); setEditing(false); }}>Save</Button> : <button className="icon-btn" onClick={() => setEditing(true)} aria-label={`Rename ${name}`}><FiEdit2 /></button>}
        <button className="icon-btn danger" onClick={() => onDelete(name)} aria-label={`Delete ${name}`}><FiTrash2 /></button>
      </div>
    </div>
  );
}

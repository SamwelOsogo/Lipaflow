import './CustomerCard.css';
import Button from '../ui/Button';
import type { Customer } from '../../types';

interface CustomerCardProps {
  customer: Customer;
  onDelete: (id: string) => void;
}

function CustomerCard({ customer, onDelete }: CustomerCardProps) {
  const { id, name, phone, email, kraPin } = customer;

  function handleDelete() {
    if (window.confirm(`Delete ${name}?`)) {
      onDelete(id);
    }
  }

  return (
    <div className="customer-card">
      <div className="customer-info">
        <h4>{name}</h4>
        <p>{phone}</p>
        {email && <p>{email}</p>}
        {kraPin && <p>KRA PIN: {kraPin}</p>}
      </div>
<Button variant="quiet" onClick={handleDelete}>        Delete
      </Button>
    </div>
  );
}

export default CustomerCard;
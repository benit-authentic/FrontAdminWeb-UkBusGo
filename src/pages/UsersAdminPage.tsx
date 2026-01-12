import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../services/userService';
import { User } from '../types/user';

const UsersAdminPage = () => {
  const [students, setStudents] = useState<User[]>([]);
  const [drivers, setDrivers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers()
      .then((users: User[]) => {
        setStudents(users.filter((u) => u.role === 'student'));
        setDrivers(users.filter((u) => u.role === 'driver'));
        setLoading(false);
      })
      .catch(() => {
        setError('Erreur lors du chargement des utilisateurs');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Étudiants</h2>
      <ul className="mb-8">
        {students.map((student) => (
          <li key={student._id}>{student.firstName} {student.lastName} ({student.email})</li>
        ))}
      </ul>
      <h2 className="text-xl font-bold mb-4">Chauffeurs</h2>
      <ul>
        {drivers.map((driver) => (
          <li key={driver._id}>{driver.firstName} {driver.lastName} ({driver.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersAdminPage;

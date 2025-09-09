import React, { useEffect, useState } from 'react'
import { Global } from '../../helpers/Global';
import { UserList } from '../user/UserList';
import { useParams } from 'react-router-dom';
import { GetProfile } from '../../helpers/GetProfile';

export const Followers = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(true);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState({});

  const params = useParams();

  useEffect(() => {
    getUsers();
    GetProfile(params.userId, setUserProfile);
  }, []);

  const getUsers = async () => {
    setLoading(true);
  
    const userId = params.userId;
  
    try {
      const request = await fetch(Global.url + "follow/followers/" + userId + "/" + page, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": localStorage.getItem("token")
        }
      });
  
      const data = await request.json();
  
      // Crear un estado para poder listarlos
      if (data.follows && data.status === "success") {
        let newUsers = data.follows.map(follow => follow.user);
  
        // Paginacion
        if (page === 1) {
          setUsers(newUsers);
        } else {
          setUsers(prevUsers => [...prevUsers, ...newUsers]);
        }
  
        setFollowing(data.user_following);
        setLoading(false);
  
        // Actualizar la variable more para paginación
        setMore(page < data.pages);
  
        // Actualizar la página solo si la solicitud es exitosa
        setPage(page + 1);
      }
    } catch (error) {
      console.error("Error al obtener los usuarios:", error);
      setLoading(false);
    }
};

  return (
    <>
      <header className="content__header">
        <h1 className="content__title">Seguidores de {userProfile.name} {userProfile.surname}</h1>
        <button className="content__button">Mostrar nuevas</button>
      </header>
      
      <UserList users={users} getUsers={getUsers} 
                following={following} setFollowing={setFollowing}
                page={page} setPage={setPage}
                more={more} loading={loading} />
    </>
  )
}

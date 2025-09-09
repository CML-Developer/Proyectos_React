import React, { useEffect, useState } from 'react'
import avatar from '../../assets/img/user.png'
import { Link, useParams } from 'react-router-dom'
import { GetProfile } from '../../helpers/GetProfile';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';
import { PublicationList } from '../publication/PublicationList';

export const Profile = () => {

    const { auth } = useAuth();
    const [user, setUser] = useState({});
    const [counters, setCounters] = useState({});
    const [ifollow, setIfollow] = useState(false);
    const [publications, setPublications] = useState([]);
    const [page, setPage] = useState(1);
    const [more, setMore] = useState(true);
    const params = useParams();

    useEffect(() => {
        const getDataUser = async () => {
            try {
                const dataUser = await GetProfile(params.userId, setUser);

                if (dataUser.following && dataUser.following._id) {
                    setIfollow(true);
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        }
        getDataUser();
        getCounters();
        getPublications(1, true);
    }, []);

    useEffect(() => {
        const getDataUser = async () => {
            try {
                const dataUser = await GetProfile(params.userId, setUser);

                if (dataUser.following && dataUser.following._id) {
                    setIfollow(true);
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        }
        getDataUser();
        setMore(true);
        getCounters();
        getPublications(1, true);
    }, [params]);

    const getCounters = async () => {
        const request = await fetch(Global.url + "user/counters/" + params.userId, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        });

        const data = await request.json();

        if (data.following >= 0) {
            setCounters(data);
        }
    }

    const follow = async (userId) => {
        // Peticion al backend para guardar el follow
        const request = await fetch(Global.url + "follow/save", {
            method: "POST",
            body: JSON.stringify({ followed: userId }),
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        });

        const data = await request.json();

        // Comprobar que este todo correcto
        if (data.status == "success") {
            setIfollow(true);
        }
    }

    const unfollow = async (userId) => {
        // Peticion al backend para borrar el follow
        const request = await fetch(Global.url + "follow/unfollow/" + userId, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        });

        const data = await request.json();

        // Comprobar que este todo correcto
        if (data.status == "success") {
            setIfollow(false);
        }

    }

    const getPublications = async (nextPage = 1, newProfile = false) => {
        const request = await fetch(Global.url + "publication/user/" + params.userId + "/" + nextPage, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        });

        const data = await request.json();

        if (data.status == "success") {
            let newPublications = data.publications;

            if (!newProfile && publications.length >= 1) {
                newPublications = [...publications, ...data.publications];
            }

            if (newProfile) {
                newPublications = data.publications;
                setMore(true);
                setPage(1);
            }

            setPublications(newPublications);

            if (!newProfile && publications.length >= (data.total - data.publications.length)) {
                setMore(false)
            }

            if (data.pages <= 1) {
                setMore(1);
            }
        }
    }

    return (
        <>
            <header className="aside__profile-info">
                <div className="profile-info__general-info">
                    <div className="general-info__container-avatar">
                        {user.user && user.user.image !== "default.png" && (
                            <img
                                src={Global.url + "user/avatar/" + user.user.image}
                                className="post__user-image"
                                alt="Foto de perfil"
                            />
                        )}
                        {user.user && user.user.image === "default.png" && (
                            <img src={avatar} className="post__user-image" alt="Foto de perfil" />
                        )}
                    </div>

                    <div className="general-info__container-names">
                        <div className="container-names__name">
                            <h1>{user.user && user.user.name} {user.user && user.user.surname}</h1>
                            {user.user && user.user._id !== auth._id && (
                                (ifollow ? (
                                    <button onClick={() => unfollow(user.user._id)} className="content__button content__button--right content__button--red">
                                        Dejar de seguir
                                    </button>
                                ) : (
                                    <button onClick={() => follow(user.user._id)} className="content__button content__button--right">
                                        Seguir
                                    </button>
                                ))
                            )}
                        </div>
                        <h2 className="container-names__nickname">{user.user && user.user.nick}</h2>
                        <p>{user.user && user.user.bio}</p>
                    </div>
                </div>

                <div className="profile-info__stats">

                    <div className="stats__following">
                        <Link to={"/social/siguiendo/" + user._id} className="following__link">
                            <span className="following__title">Siguiendo</span>
                            <span className="following__number">{counters.following}</span>
                        </Link>
                    </div>
                    <div className="stats__following">
                        <Link to={"/social/seguidores/" + user._id} className="following__link">
                            <span className="following__title">Seguidores</span>
                            <span className="following__number">{counters.followed}</span>
                        </Link>
                    </div>

                    <div className="stats__following">
                        <Link to={"/social/perfil/" + user._id} className="following__link">
                            <span className="following__title">Publicaciones</span>
                            <span className="following__number">{counters.publications}</span>
                        </Link>
                    </div>

                </div>
            </header>

            <PublicationList 
                publications={publications} 
                getPublications={getPublications} 
                page={page}
                setPage={setPage}
                more={more}
                setMore={setMore}
            />

            <br/>

        </>
    )
}

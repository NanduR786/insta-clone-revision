import { Navbar } from "../Navbar";
import { TailSpin } from 'react-loader-spinner';
import Cookies from 'js-cookie';
import { useCallback, useEffect, useState } from "react";
import Slider from 'react-slick';
import './index.css';
import { PostItem } from '../PostItem'

const StoriesPrevArrow = (props) => {
    const { className, onClick } = props;
    return (
        <button
            type="button"
            className={`${className} story-arrow prev-arrow`}
            onClick={onClick}
        >
            ‹
        </button>
    );
};

const StoriesNextArrow = (props) => {
    const { className, onClick } = props;
    return (
        <button
            type="button"
            className={`${className} story-arrow next-arrow`}
            onClick={onClick}
        >
            ›
        </button>
    );
};

export const HomePage = () => {
    const [userStoriesList, setUserStoriesList] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [userPostsList, setUserPostsList] = useState([])

    const jwtToken = Cookies.get('jwt_token')

    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 7,
        slidesToScroll: 3,
        prevArrow: <StoriesPrevArrow />,
        nextArrow: <StoriesNextArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 3,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 2,
                }
            }
        ]
    }

    const getUserStories = useCallback(async () => {
        try {
            setIsLoading(true)
            const apiUrl = 'https://apis.ccbp.in/insta-share/stories'
            const options = {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${jwtToken}`
                }
            }
            const response = await fetch(apiUrl, options);
            const data = await response.json();

            if (response.ok) {
                console.log(data.users_stories)
                setIsLoading(false);
                const stories = data.users_stories || [];
                setUserStoriesList(stories);
            } else {
                setIsLoading(false);
                setUserStoriesList([]);
            }
        } catch (e) {
            console.log(e.error_msg)
        }
    }, [jwtToken]);

    const getUserPosts = useCallback(async () => {
        try {
            setIsLoading(true)
            const apiUrl = 'https://apis.ccbp.in/insta-share/posts'
            const options = {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${jwtToken}`
                }
            }
            const response = await fetch(apiUrl, options);
            const data = await response.json();

            if (response.ok) {
                console.log(data.posts)
                setIsLoading(false);
                const posts = data.posts || [];
                setUserPostsList(posts);
            } else {
                setIsLoading(false);
                setUserPostsList([]);
            }
        } catch (e) {
            console.log(e.error_msg)
        }
    }, [jwtToken])

    useEffect(() => {
        getUserStories()
        getUserPosts()
    }, [getUserStories, getUserPosts])

    return (
        <section className="home-section">
            <Navbar />
            <div className="home-page-container">
                {isLoading && (
                    <div className="loader-container" testid="loader">
                        <TailSpin color="#4094EF" height={50} width={50} />
                    </div>
                )}
                <div className="home-page-carousel-section">

                    <div className="slider-container">
                        <Slider {...settings}>
                            {userStoriesList.map(eachStory => (
                                <div key={eachStory.user_id} className="story-item">
                                    <img
                                        src={eachStory.story_url}
                                        alt="user story"
                                        className="story-avatar"
                                    />
                                    <p className="story-name">{eachStory.user_name}</p>
                                </div>
                            ))}
                        </Slider>
                    </div>

                </div>
                <div className="users-post-section">
                    {userPostsList.map(eachPost => (
                        <PostItem
                            key={eachPost.post_id}
                            postDetails={eachPost}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

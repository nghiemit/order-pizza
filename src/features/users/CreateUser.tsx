import React, { useState, type ChangeEvent, type FormEvent } from 'react'
import Button from '../../ui/Button';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../redux-toolkit/hooks';
import { updateName } from '../../redux-toolkit/features/userSlice';

export const CreateUser = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [username, setUserName] = useState<string>("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUserName(e.target.value)
    }
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!username.trim()) return;
        dispatch(updateName(username))
        navigate("/menu")

    }
    console.log(username, 'username');

    return (
        <form onSubmit={handleSubmit}>
            <p className="mb-4 text-sm text-stone-600 md:text-base">
                👋 Welcome! Please start by telling us your name:
            </p>

            <input
                type="text"
                placeholder="Your full name"
                value={username}
                onChange={handleChange}
                className="input mb-8 w-72"
            />
            {
                username && <div>
                    <Button type="primary">Start ordering</Button>
                </div>
            }

        </form>
    )
}

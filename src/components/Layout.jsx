import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Layout({ children, handleShowModal }) {
    const { currentUser, signOut } = useAuth();

    const header = (
        <header>
            <div>
                <h1 className="text-gradient">Pawsome</h1>
            </div>
            <div>
                {currentUser ? (
                    <button onClick={signOut}>Log Out</button>
                ) : (
                    <button onClick={handleShowModal}>Sign Up Free</button>
                )}
            </div>
        </header>
    );

    const footer = (
        <footer>

            <p>
                <span className="text-gradient">Trusted by happy tails everywhere</span>
            </p>
        </footer>
    );

    return (
        <>
            {header}
            <main>{children}</main>
            {footer}
        </>
    );
}

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default function Authentication({ handleCloseModal }) {

    const [isRegistration, setIsRegistration] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isAuthenticating, setIsAuthenticating] = useState(false);

    async function handleSubmit() {
        if (!email || !password || isAuthenticating) { return; }
        setIsAuthenticating(true);
        try {
            if (isRegistration) {
                // Register User
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                // Login User
                await signInWithEmailAndPassword(auth, email, password);
            }
            handleCloseModal();
        } catch (err) {
            console.log(err.message);
            // You might want to show this error to the user in the UI
        } finally {
            setIsAuthenticating(false);
        }
    }

    return createPortal(
        <div className="modal-container">
            <button onClick={handleCloseModal} className="modal-underlay" />
            <div className="modal-content">
                <div className="section-header">
                    <i className="fa-solid fa-lock"></i>
                    <h2>{isRegistration ? 'Sign Up' : 'Login'}</h2>
                </div>

                <p>
                    {isRegistration ? 'Create an account to save your progress!' : 'Sign in to access your data!'}
                </p>

                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                />
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    type="password"
                />

                <button
                    onClick={handleSubmit}
                    className="cta-button"
                    style={{ width: '100%', marginTop: '1rem' }}
                >
                    <p>{isAuthenticating ? 'Authenticating...' : 'Submit'}</p>
                </button>

                <hr style={{ width: '100%', margin: '1rem 0', borderColor: 'var(--border-secondary)' }} />

                <div className="register-container">
                    <p>{isRegistration ? 'Already have an account?' : 'Don\'t have an account?'}</p>
                    <button
                        onClick={() => setIsRegistration(!isRegistration)}
                        style={{ color: 'var(--color-link)' }}
                    >
                        <p>{isRegistration ? 'Sign in' : 'Sign up'}</p>
                    </button>
                </div>
            </div>
        </div>,
        document.getElementById('portal')
    );
}

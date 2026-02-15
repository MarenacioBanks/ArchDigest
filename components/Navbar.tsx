import { Box } from "lucide-react";
import Button from "./ui/Button";
import { useOutletContext } from "react-router";

export function Navbar() {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>() // Replace with actual user data
    const handleAuthClick = async () => {
        if (isSignedIn) {
            try {
                await signOut();
            } catch (error) {
                console.error(`Puter sign out failed: ${error}`);

            }
            return;
        }
        try {
            await signIn();
        } catch (error) {
            console.error(`Puter sign in failed: ${error}`);
        }
        return;   
    };
    return (
        <header className="navbar">
            <nav className="inner">
                <div className="left">
                    <div className="brand">
                        <Box className="logo" />

                        <span className="name">
                            ArchDigest
                        </span>
                    </div>

                    <ul className="links">
                        <a href="#" className="link">Product</a>
                        <a href="#" className="link">Pricing</a>
                        <a href="#" className="link">Community</a>
                        <a href="#" className="link">Enterprise</a>
                    </ul>
                </div>
                <div className="actions">
                    {isSignedIn ? (
                        <>
                            <span className="greeting"> {userName ? `Hi, ${userName}` : 'Sign in'}</span>
                            <Button size="sm" variant="secondary"
                             onClick={handleAuthClick} className="btn">
                                Log out
                            </Button>  
                        </>

                    ) : (
                        <>
                            <Button onClick={handleAuthClick} size="sm" variant="secondary">
                                Log in
                            </Button>

                            <a href="#upload" className="cta">Get Started
                        </a>
                        </>
                    )}
                    
                </div>
            </nav>
        </header>
      
    );
}

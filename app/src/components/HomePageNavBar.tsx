import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router';
import { getUserIdFromCookie, signOut } from '../services/userService';
import { useDispatch } from 'react-redux';
import { logout } from '../services/authSlice';

const navItems = [
    { label: 'Comment', path: '/comment' },
    { label: 'Ingredient', path: '/ingredient' },
];

function NavigationButtons() {
    const navigate = useNavigate();
    return (
        <>
            {navItems.map((item) => (
                <Button
                    key={item.label}
                    color="inherit"
                    sx={{ my: 0, display: 'block' }}
                    onClick={() => navigate(item.path)}
                >
                    {item.label}
                </Button>
            ))}
        </>
    );
}

export default function MenuAppBar(isGuest: boolean) {
    const [auth, setAuth] = React.useState(!isGuest);
    const [profileAnchorEl, setProfileAnchorEl] = React.useState<null | HTMLElement>(null);
    const [navAnchorEl, setNavAnchorEl] = React.useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleProfileMenu = (event: React.MouseEvent<HTMLElement>) => {
        setProfileAnchorEl(event.currentTarget);
    };

    const handleNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setNavAnchorEl(event.currentTarget);
    };

    const handleCloseProfileMenu = () => {
        setProfileAnchorEl(null);
    };

    const handleCloseNavMenu = () => {
        setNavAnchorEl(null);
    };

    const gotToLoginPage = () => {
        navigate('/');
    };

    const gotToGuestHome = () => {
        signOut();
        dispatch(logout());
        navigate('/home/guest');
    };

    const goToUserPage = () => {
        const id = getUserIdFromCookie();
        navigate(`/userprofile/${id}`);
    };

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="fixed">
                <Toolbar>
                    {/* Menu Icon for Small Screens */}
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ display: { xs: 'flex', md: 'none' }, mr: 2 }}
                        onClick={handleNavMenu}
                    >
                        <MenuIcon />
                    </IconButton>
                    {/* Home Title */}
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{
                            flexGrow: 1,
                            fontFamily: '"Lobster", cursive',  
                            fontSize: '1.5rem',  
                            fontWeight: 'bold'
                        }}
                    >
                        Flavor Lab
                    </Typography>
                    {/* Navigation Buttons for Larger Screens */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        <NavigationButtons />
                    </Box>
                    {/* User Account Section */}
                    {auth ? (
                        <div>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="profile-menu"
                                aria-haspopup="true"
                                onClick={handleProfileMenu}
                                color="inherit"
                            >
                                <AccountCircle />
                            </IconButton>
                            <Menu
                                id="profile-menu"
                                anchorEl={profileAnchorEl}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(profileAnchorEl)}
                                onClose={handleCloseProfileMenu}
                            >
                                <MenuItem onClick={goToUserPage}>Profile</MenuItem>
                                <MenuItem onClick={gotToGuestHome}>Sign Out</MenuItem>
                            </Menu>
                        </div>
                    ) : (
                        <Button color="inherit" onClick={gotToLoginPage}>
                            Login
                        </Button>
                    )}
                </Toolbar>
                {/* Menu for Small Screens */}
                <Menu
                    id="nav-menu"
                    anchorEl={navAnchorEl}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    open={Boolean(navAnchorEl)}
                    onClose={handleCloseNavMenu}
                >
                    {navItems.map((item) => (
                        <MenuItem
                            key={item.label}
                            onClick={() => {
                                navigate(item.path);
                                handleCloseNavMenu();
                            }}
                        >
                            {item.label}
                        </MenuItem>
                    ))}
                </Menu>
            </AppBar>
        </Box>
    );
}
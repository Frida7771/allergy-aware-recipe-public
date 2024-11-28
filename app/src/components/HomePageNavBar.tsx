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

export default function MenuAppBar(isGuest: boolean) {
    const [auth, setAuth] = React.useState(!isGuest);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const navigate  = useNavigate();
    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };
    const gotToRecipePage=()=>{
        navigate("/recipe");
    }
    const gotToCommentPage=()=>{
        navigate("/comment");
    }
    const gotToIngredientPage=()=>{
        navigate("/ingredient");
    }
    const gotToLoginPage=()=>{
        signOut();
        navigate("/");
    }
    const goToUserPage=()=>{
        const id = getUserIdFromCookie();
        navigate(`/userprofile/${id}`);
    }


    return (
        <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
            <Toolbar>
            <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2 }}
            >
                <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Home
            </Typography>
            <Box sx={{ flexGrow: 100, display: { xs: 'none', md: 'flex' } }}>
                <Button 
                    onClick={gotToRecipePage} 
                    sx={{ my: 3, color: 'white', display: 'block' }}>
                        Recipe
                </Button>

                <Button 
                    onClick={gotToCommentPage} 
                    sx={{ my: 3, color: 'white', display: 'block' }}>
                        Comment
                </Button>

                <Button 
                    onClick={gotToIngredientPage} 
                    sx={{ my: 3, color: 'white', display: 'block' }}>
                        Ingredient
                </Button>
            </Box>
            {auth && (
                <div>
                <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleMenu}
                    color="inherit"
                >
                    <AccountCircle />
                </IconButton>
                <Menu
                    id="menu-appbar"
                    anchorEl={anchorEl}
                    anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                    }}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                >
                    <MenuItem onClick={goToUserPage}>Profile</MenuItem>
                    <MenuItem onClick={gotToLoginPage}>Sign Out</MenuItem>
                </Menu>
                </div>
            )}
            {!auth && (
                <Button color="inherit" onClick={gotToLoginPage}>Login</Button>
            )}
            </Toolbar>
        </AppBar>
        </Box>
    );
    }
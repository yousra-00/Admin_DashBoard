import { styled, useTheme } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import PieChartOutlinedIcon from '@mui/icons-material/PieChartOutlined';
import { Avatar, Typography, Box } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { grey } from '@mui/material/colors';
import AvatarImg from '../Imgs/Avatar.png'
import { useAuth } from "../context/AuthContext";
const drawerWidth = 240;
// Mini variant Drawer mixins
const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `60px`,
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const DrawerStyled = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

export default function SideBar({ open, handleDrawerClose }) {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { currentRole } = useAuth();

  const Array1 = [
    { text: 'Dashboard', icon: <HomeOutlinedIcon />, path: '/', roles: ['Admin', 'Manager', 'User'] },
    { text: "Manage Team", icon: <PeopleOutlinedIcon />, path: '/team', roles: ['Admin'] },
  ];

  const Array2 = [
    { text: 'Profile Form', icon: <PersonOutlinedIcon />, path: '/profile', roles: ['Admin', 'Manager',] },
    { text: 'FAQ Page', icon: <HelpOutlineOutlinedIcon />, path: '/help', roles: ['Admin', 'Manager', 'User'] }
  ];

  const Array3 = [
    { text: 'Bar Chart', icon: <BarChartOutlinedIcon />, path: '/bar', roles: ['Admin', 'Manager'] },
    { text: "Pie Chart", icon: <PieChartOutlinedIcon />, path: '/pie', roles: ['Admin', 'Manager'] },
  ];

  const renderList = (list) =>
    list
      .filter((item) => item.roles.includes(currentRole)) 
      .map((item) => (
        <ListItem 
          key={item.path} 
          disablePadding 
          sx={{ 
            display: "block",
            bgcolor: location.pathname === item.path ? (theme.palette.mode === 'dark' ? grey[800] : grey[300]) : "transparent",
            transition: '0.25s' 
          }}
          onClick={() => navigate(item.path)}
        >
          <ListItemButton
            sx={{
              minHeight: 48,
              px: 2.5,
              justifyContent: open ? "initial" : "center",
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                justifyContent: "center",
                mr: open ? 3 : "auto",
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
          </ListItemButton>
        </ListItem>
      ));

  return (
    <DrawerStyled variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
      
      <Divider />
      
      <Box sx={{ py: 2 }}>
        <Avatar 
          alt="User" 
          src={currentRole === 'Admin' ? AvatarImg : null} 
          sx={{ mx: 'auto', width: open ? 88 : 44, height: open ? 88 : 44, transition: '0.25s', }} 
        />
        <Typography sx={{ textAlign: 'center', mt: 1, fontSize: open ? 15 : 0, transition: '0.25s', fontWeight: 'bold' }}>
          {currentRole === 'Admin' ? 'Yousra ' : 'Guest User'}
        </Typography>
        <Typography sx={{ textAlign: 'center', color: theme.palette.primary.main, fontSize: open ? 13 : 0, transition: '0.25s' }}>
          {currentRole}
        </Typography>
      </Box>

      <Divider />
      <List>{renderList(Array1)}</List>
      <Divider />
      <List>{renderList(Array2)}</List>
      <Divider />
      <List>{renderList(Array3)}</List>
    </DrawerStyled>
  );
}
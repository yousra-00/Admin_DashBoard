import { DataGrid } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import { Typography, useTheme } from '@mui/material';
import { lightBlue } from '@mui/material/colors';
import { teal } from '@mui/material/colors';
import { purple } from '@mui/material/colors';
import { useUsers } from '../../context/UserContext';
import {IconButton} from '@mui/material';
import { DeleteOutlineOutlined } from '@mui/icons-material';
export default function Team(){
      const { users, removeUser } = useUsers();
  const theme = useTheme()
    const columns = [
    { field: "id", headerName: "ID",  
       headerAlign: "center",
      align: "center",
    flex:0.4
    },
    {
      field: "name",
      headerName: "Name",
      cellClassName: "name-column--cell",
      flex: 0.6,
       headerAlign: "center",
      align: "center",
    },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      flex: 0.5,
       headerAlign: "center",
      align: "center",
    },
    {
      field: "phone",
      headerName: "Phone Number",
     flex: 0.8,
       headerAlign: "center",
      align: "center",
    },
    {
      field: "email",
      headerName: "Email",
   flex: 0.9,
       headerAlign: "center",
      align: "center",
    },
    {
      field: "accessLevel",
      headerName: "Access Level",
      flex: 1,
       headerAlign: "center",
      align: "center",
      renderCell: ({ row: { access } }) => {
        return (
          <Box
           sx={{
            width:'120px',
            padding:'8px 5px ',
            borderRadius:'5px',
            margin:'auto',
           bgcolor:access==='Admin' ?lightBlue[500]:access==='User' ? teal[400] :purple[400],
          marginTop:'5px'
           }}
          >
         
            <Typography  sx={{color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',gap:'7px'}}>
                   {access === "Admin" && <AdminPanelSettingsOutlinedIcon />}
            {access === "Manager" && <SecurityOutlinedIcon />}
            {access === "User" && <LockOutlinedIcon />}
              {access}
            </Typography>
          </Box>
        );
      },
    },
        {
                field: "delete",
                headerName: "Delete",
                align: "center",
                headerAlign: "center",
                width: 100,
                sortable: false,
                renderCell: (params) => (
                    <IconButton
                        onClick={() => removeUser(params.row.id)}
                        color="error"
                    >
                        <DeleteOutlineOutlined />
                    </IconButton>
                ),
            },
  ];


    return (
        <>
          <Box sx={{
                    m:2,
                    textAlign:'center'
                }}
               
                >
             <Typography variant="h2" sx={{
                textTransform:'uppercase',
                fontSize:'30px',
                color: theme.palette.primary.main,
                fontWeight:'bold'
             }}>
         Team
        </Typography>
        <Typography variant="h6">
           Manage the Team Members
        </Typography>
        </Box>
      <Box sx={{ height: 650, width: '93%',margin:'auto'}}>
        <DataGrid
  rows={users}
  columns={columns}
  // disableColumnResize
  
  sx={{
    "& .MuiDataGrid-row": {
  cursor: "pointer",
}
  }}

/>
      </Box>
        </>
    )
}
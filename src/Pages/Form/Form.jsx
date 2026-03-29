import { Box, Button, MenuItem, useTheme } from "@mui/material"
import{ TextField} from "@mui/material"
import{ Typography} from "@mui/material"
import { grey } from '@mui/material/colors';
import { useForm } from "react-hook-form"
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useState } from "react";
import { useUsers } from "../../context/UserContext";
import { red } from '@mui/material/colors';

export default function CreateUser() {
  const [snackbarMessage, setSnackbarMessage] = useState("");
const [snackbarSeverity, setSnackbarSeverity] = useState("success");
      const { users } = useUsers();
 
    const theme =useTheme()
    const role = [
  {
    value: 'Admin',
    label: 'Admin',
  },
  {
    value: 'Manager',
    label: 'Manager',
  },
  {
    value: 'User',
    label: 'User',
  },
 
];
const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;
const emailRegExp =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const {
    register,
    handleSubmit,
    
    formState: { errors },
    reset
  } = useForm()
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };
    const { addUser } = useUsers();

 

const onSubmit = (data) => {
  const emailExists = users.some(user => user.email === data.email);
  const phoneExists = users.some(user => user.phone === data.PhoneNumber);

  if (emailExists || phoneExists) {
    handleClick();
    setSnackbarMessage(
      emailExists && phoneExists
        ? "Email and Phone already exist!"
        : emailExists
        ? "Email already exists!"
        : "Phone already exists!"
    );
    setSnackbarSeverity("error"); 
    return;
  }

  addUser({
   id: data.id || Date.now() + Math.random(),
    name: data.YourName,
    email: data.email,
    phone: data.PhoneNumber,
    age: data.YourAge,
    access: data.role || "User",
  });

  setSnackbarMessage("User created successfully");
  setSnackbarSeverity("success");
  handleClick();
  reset();
};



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
 Create user
</Typography>
<Typography variant="h6">
    Create a New User Profile
</Typography>
</Box>
         <Box
      component="form"
      sx={{   '& > :not(style)': { m: 1, width: '80%' },  display:'flex',flexDirection:'column' ,justifyContent:'center',alignItems:'center',gap:'10px'}}
      noValidate
      autoComplete="off" 
 onSubmit={handleSubmit(onSubmit)}
    >
      <TextField  label="Your Name" variant="filled" 
      {...register("YourName", { required: true })} 
       error={Boolean(errors.YourName)}
       helperText={Boolean(errors.YourName) ? "your name is required" : null}
      
      
      />
      <TextField  label="Your Age" variant="filled"  
     
      {...register("YourAge", {
  required: "Age is required",
  min: { value: 18, message: "Minimum age is 18" },
  max: { value: 99, message: "Maximum age is 99" },
})}

error={Boolean(errors.YourAge)}
helperText={errors.YourAge?.message}
      />
     <TextField  label="Phone Number" variant="filled" 
      {...register("PhoneNumber", { required: true,    pattern:phoneRegExp

   , })} 
       error={Boolean(errors.PhoneNumber)}
       helperText={Boolean(errors.PhoneNumber) ? "write a valid phone number" : null}
     />
      <TextField
  label="Email"
  variant="filled"
  {...register("email", {
    required: true,
    pattern: 
       emailRegExp,
      
  })}
  error={Boolean(errors.email)}
  helperText={Boolean(errors.email) ? "write a valid email" : null}
/>
     <TextField
          id="filled-select-currency"
          select
          label="Your Role"
          defaultValue="User"
           {...register("role")}
          variant="filled"
        >
          {role.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        
        </TextField>
        <Box sx={{textAlign:'right'}}>
        <Button type='submit' sx={{
            bgcolor:theme.palette.primary.main,
            color:theme.palette.mode === "dark"?grey[900]:'#fff',
            fontWeight:'bold',
            
        }}>
          Create New User
        </Button>
        </Box>
         <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}  anchorOrigin={{ vertical:'bottom', horizontal:'right' }}> 
        <Alert
          onClose={handleClose}
          
          variant="filled"
          sx={{ width: {xs:"100%",md:'25%',sm:'50%'},padding:'5px',bgcolor:snackbarSeverity=='error'? red[900] :theme.palette.primary.main ,
            color:theme.palette.mode === "dark"?grey[900]:'#fff',}}
        >
         {snackbarMessage}
        </Alert>
      </Snackbar>

   
    </Box>
        </>
    )
}
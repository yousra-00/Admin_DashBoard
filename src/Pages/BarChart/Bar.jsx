import { Box, useTheme, Typography } from '@mui/material'
import { ResponsiveBar } from '@nivo/bar'
import { useUsers } from '../../context/UserContext';
import { lightBlue } from '@mui/material/colors';
import { teal } from '@mui/material/colors';
import { purple } from '@mui/material/colors';
export default function Bar() {
    const {users} = useUsers()
    const theme = useTheme()
 const ageMap = {};
  users.forEach(user => {
    if (!ageMap[user.age]) ageMap[user.age] = { age: user.age, Admin: 0, Manager: 0, User: 0 };
    ageMap[user.age][user.access] += 1;
  });

  const barData = Object.values(ageMap).sort((a, b) => a.age - b.age); 
const totalUsers= users.length
    return (
  <Box sx={{ width: {md:'70%', xs:'100%'}, height: "600px",margin:'auto' }}>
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
 Bar Chart
</Typography>
<Typography variant="h6">
  Distribution of Team Members by Age
</Typography>
</Box>
{totalUsers>0? 
 <ResponsiveBar
            data={barData}
            keys={["Admin", "Manager", "User"]}
            indexBy="age"
            margin={{ top: 50, right: 50, bottom: 50, left: 60 }}
            padding={0.3}
            colors={[lightBlue[500], purple[400], teal[400]]}
            tooltip={({ id, value, indexValue }) => `${id} users aged ${indexValue}: ${value}`}
            animate={true}
            motionConfig="gentle"
            theme={{ 

              axis: {
                        ticks: {
                            text: {
                                fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary
                            }
                        },
                        legend: {
                            text: {
                                fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary,fontSize:'18px'
                            }
                        }
                    },

                    legends: {
                        text: {
                            fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary,
                        }
                    },

                    labels: {
                        text: {
                            fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary,fontSize:'18px'
                        }
                    },
}}
            legends={[
              {
                 dataFrom: 'keys',
                        anchor: 'top-right',
                        direction: 'column',
                        translateX: 120,
                        itemsSpacing: 3,
                        itemWidth: 160,
                        itemHeight: 16
              }
            ]}
              axisBottom={{ legend: 'Age', legendOffset: 40 }} 
                axisLeft={{ legend: 'Number of Users', legendOffset: -50 }}
                
          />
:  <Typography sx={{
        marginTop:'150px',textAlign:'center',fontSize:'23px'
      }}>No Data Available</Typography>
}
         
        </Box>
    )
}


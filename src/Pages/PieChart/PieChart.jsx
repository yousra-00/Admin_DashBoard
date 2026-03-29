import { useUsers } from "../../context/UserContext"
import { Box, useTheme,Typography} from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import { lightBlue } from '@mui/material/colors';
import { teal } from '@mui/material/colors';
import { purple } from '@mui/material/colors';
export default function PieChart() {
    const {users} = useUsers()
    const theme = useTheme()
  const admins = users.filter(u => u.access === "Admin").length;
  const managers = users.filter(u => u.access === "Manager").length;
  const normalUsers = users.filter(u => u.access === "User").length;
  const totalUsers = users.length;

     const pieData = [
    { id: "Admin", label: "Admin", value: admins, color: lightBlue[500] },
    { id: "Manager", label: "Manager", value: managers, color: purple[400] },
    { id: "User", label: "User", value: normalUsers, color: teal[400] }
  ];
    return(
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
 Pie Chart
</Typography>
<Typography variant="h6">
  Team Composition by Role
</Typography>
</Box>
{totalUsers >0 ?
<Box sx={{ width: {md:'70%', xs:'100%'}, height:'500px', margin:'auto' }}>
                  <ResponsivePie
                    data={pieData}
                    margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                    colors={{ datum: "data.color" }}
                    innerRadius={0.5}
                    padAngle={0.7}
                    cornerRadius={3}
                    activeOuterRadiusOffset={8}
                    tooltip={({ datum }) => `${datum.id}: ${datum.value}`}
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
                                fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary
                            }
                        }
                    },

                    legends: {
                        text: {
                            fill: theme.palette.mode === "dark" ? "#d0d0d0" : theme.palette.text.primary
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
                        anchor: "bottom",
                        direction: "row",
                        translateY: 60,
                        itemWidth: 110,
                        itemHeight: 22,
                        itemsSpacing: 18,
                        symbolShape: "circle",
                    }
                ]}
                  />
                </Box>
: <Typography sx={{
        marginTop:'150px',textAlign:'center',fontSize:'23px'
      }}>No Data Available</Typography>

}
          
        
        </>
    )
}
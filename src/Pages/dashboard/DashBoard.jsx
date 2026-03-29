import { Box, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import { ResponsiveBar } from "@nivo/bar";
import { useUsers } from "../../context/UserContext";
import { lightBlue, teal, purple } from "@mui/material/colors";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { users } = useUsers();
  const theme = useTheme();
  const { currentRole } = useAuth();

  const totalUsers = users.length;
  const admins = users.filter(u => u.access === "Admin").length;
  const managers = users.filter(u => u.access === "Manager").length;
  const normalUsers = users.filter(u => u.access === "User").length;

  const pieData = [
    { id: "Admin", label: "Admin", value: admins, color: lightBlue[500] },
    { id: "Manager", label: "Manager", value: managers, color: purple[400] },
    { id: "User", label: "User", value: normalUsers, color: teal[400] }
  ];

  // Prepare bar chart data
  const ageMap = {};
  users.forEach(user => {
    if (!ageMap[user.age]) ageMap[user.age] = { age: user.age, Admin: 0, Manager: 0, User: 0 };
    ageMap[user.age][user.access] += 1;
  });
  const barData = Object.values(ageMap).sort((a, b) => a.age - b.age);

  return (
    <Box sx={{ padding: "20px" }}>
      {/* Header */}
      <Box sx={{ m: 2, textAlign: 'center' }}>
        <Typography variant="h2" sx={{
          textTransform: 'uppercase',
          fontSize: '30px',
          color: theme.palette.primary.main,
          fontWeight: 'bold'
        }}>
          Dashboard
        </Typography>
        <Typography variant="h6">Manage the Dashboard</Typography>
      </Box>

      {/* Stats */}
      <Box sx={{ display: "flex", gap: "20px", mb: 4, flexWrap: "wrap" }}>
        {[
          { label: "Total Users", value: totalUsers, color: theme.palette.primary.main },
          { label: "Admins", value: admins, color: lightBlue[500] },
          { label: "Managers", value: managers, color: purple[400] },
          { label: "Users", value: normalUsers, color: teal[400] }
        ].map((stat, i) => (
          <Box
            key={i}
            sx={{
              p: 2,
              bgcolor: stat.color,
              color: "#fff",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "0.3s",
              "&:hover": { boxShadow: "0px 4px 20px rgba(0,0,0,0.3)" }
            }}
          >
            {stat.label}: {stat.value}
          </Box>
        ))}
      </Box>

      {/* Charts */}
      {currentRole !== 'User' ? (
        totalUsers > 0 ? (
          <Box sx={{ display: "flex", gap: "20px", flexWrap: "wrap", flexDirection: { xs: 'column', md: 'row' } }}>
            {/* Pie Chart */}
            <Box sx={{ width: { md: '70%', xs: '100%' }, height: '500px', margin: 'auto' }}>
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
                    ticks: { text: { fill: theme.palette.text.primary } },
                    legend: { text: { fill: theme.palette.text.primary } }
                  },
                  legends: { text: { fill: theme.palette.text.primary } },
                  labels: { text: { fill: theme.palette.text.primary, fontSize: '18px' } }
                }}
                legends={[{
                  anchor: "bottom",
                  direction: "row",
                  translateY: 60,
                  itemWidth: 110,
                  itemHeight: 22,
                  itemsSpacing: 18,
                  symbolShape: "circle",
                }]}
              />
            </Box>

            {/* Bar Chart */}
            <Box sx={{ width: { md: '45%', xs: '100%' }, height: "500px", margin: 'auto' }}>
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
                    ticks: { text: { fill: theme.palette.text.primary } },
                    legend: { text: { fill: theme.palette.text.primary, fontSize: '18px' } }
                  },
                  legends: { text: { fill: theme.palette.text.primary } },
                  labels: { text: { fill: theme.palette.text.primary, fontSize: '18px' } }
                }}
                legends={[{
                  dataFrom: 'keys',
                  anchor: 'top-right',
                  direction: 'column',
                  translateX: 120,
                  itemsSpacing: 3,
                  itemWidth: 160,
                  itemHeight: 16
                }]}
                axisBottom={{ legend: 'Age', legendOffset: 40 }}
                axisLeft={{ legend: 'Number of Users', legendOffset: -50 }}
              />
            </Box>
          </Box>
        ) : (
          <Typography sx={{ mt: 10, textAlign: 'center', fontSize: '23px' }}>No Data Available</Typography>
        )
      ) : (
        <Typography sx={{ mt: 10, textAlign: 'center', fontSize: '23px', color: 'error.main' }}>
          🔒 Admin Access Required to view Charts
        </Typography>
      )}
    </Box>
  );
}
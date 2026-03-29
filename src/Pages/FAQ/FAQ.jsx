import { Box, Typography, Accordion, AccordionSummary, AccordionDetails, useTheme } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FAQ = () => {
  const theme = useTheme();

  const faqItems = [
    
    {
      question: "How do I add a new user or team member?",
      answer: "Go to the Team page, and fill in the required information."
    },
    {
      question: "Can I delete a user from my team?",
      answer: "Yes, you can remove a user by clicking the delete icon in the Team section."
    },
    {
      question: "How do I manage user roles and permissions?",
      answer: "Assign roles like Admin, Manager, or User when creating or editing a user to control their access."
    },
    {
      question: "Can I export data or download reports?",
      answer: "Currently, you can view all data on the dashboard. Exporting options will be available in future updates."
    },
    {
      question: "What types of charts are available?",
      answer: "The dashboard provides Bar, Line, and Pie charts for visualizing your data."
    },
    {
      question: "Is there support if I face an issue?",
      answer: "Yes, you can contact support through the Help or Contact section for any issues or questions."
    },
   
  ];

  return (
    <Box m="20px">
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
 FAQ
</Typography>
<Typography variant="h6">
   Frequently Asked Questions
</Typography>
</Box>

      {faqItems.map((item, index) => (
        <Accordion key={index} sx={{ mb: 4}}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography  variant="h5" >
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography sx={{color:theme.palette.primary.main}}>{item.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQ;
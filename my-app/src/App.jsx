
import Student from "./Components/Student";
function App(){
  return(
    <>
    <h1>Students Data</h1>
    <Student
    Name="Ali"
    Course="BCA" 
    RollNumber="143"
    />
    <Student
    Name="subhan"
    Course="BA"
    RollNumber="786"
    />
    <Student
    Name="Aanya"
    Course="BBA"
    RollNumber="123" 
    />
    </>
  );
}
export default App;
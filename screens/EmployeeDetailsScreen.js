import { View, Text } from "react-native";

export default function EmployeeDetailsScreen({ route }) {
  const { employee } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text>Name: {employee.name}</Text>
      <Text>Experience: {employee.yearsOfExperience} years</Text>
      <Text>Joining Date: {employee.joiningDate}</Text>
      <Text>Skills: {employee.skills.join(", ")}</Text>
    </View>
  );
}

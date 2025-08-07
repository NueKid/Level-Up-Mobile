import { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import AssessmentGrid from '../features/dashboard/AssessmentGrid';
import MajorGoalProg from "../features/dashboard/MajorGoalProg";
import MonthGoalProg from "../features/dashboard/MonthGoalProg";
import QuarterGoalProg from "../features/dashboard/QuarterGoalProg";

const sampleData = {
  Physical: 7,
  Financial: 8,
  Business: 6,
  Lifestyle: 5,
  Mental: 7,
  Spiritual: 4,
  Family: 6,
  Relationship: 9
};

const Dashboard = () => {
    return (
        <ScrollView>
            <View style={{ alignItems: 'center'}}>
                <Text style={{ fontSize: 18, marginBottom: 10 }}>Dashboard</Text>
                <AssessmentGrid data={sampleData} />
                <MajorGoalProg />
                <QuarterGoalProg />
                <MonthGoalProg />
            </View>
        </ScrollView>
    )
}

export default Dashboard;

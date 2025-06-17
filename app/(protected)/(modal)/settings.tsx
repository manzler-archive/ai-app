import {
  View,
  Text,
  ScrollView,
  Switch,
  Pressable,
  StyleSheet,
} from "react-native";
import React, { useState, ReactNode } from "react";
import colors from "../../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { supabase } from "@/lib/supabase";

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

interface SettingRowProps {
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  value?: ReactNode;
  onPress?: () => void;
  type?: "arrow" | "switch";
}

const SettingsSection = ({ title, children }: SettingsSectionProps) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionContent}>{children}</View>
  </View>
);

const SettingRow = ({
  icon,
  title,
  value,
  onPress,
  type = "arrow",
}: SettingRowProps) => (
  <Pressable onPress={onPress} style={styles.settingRow}>
    <View style={styles.settingLeft}>
      <Ionicons
        name={icon}
        size={22}
        color={colors.primary}
        style={styles.settingIcon}
      />
      <Text style={styles.settingTitle}>{title}</Text>
    </View>
    <View style={styles.settingRight}>
      {type === "arrow" && (
        <>
          <Text style={styles.settingValue}>{value}</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.greyLight} />
        </>
      )}
      {type === "switch" && value}
    </View>
  </Pressable>
);

const Page = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      automaticallyAdjustsScrollIndicatorInsets
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>
          Manage your account and preferences
        </Text>
      </View>

      <SettingsSection title="Account">
        <SettingRow
          icon="person-outline"
          title="Profile"
          value="John Doe"
          onPress={() => {}}
        />
        <SettingRow
          icon="mail-outline"
          title="Email"
          value="john@example.com"
          onPress={() => {}}
        />
        <SettingRow
          icon="key-outline"
          title="Change Password"
          value=""
          onPress={() => {}}
        />
      </SettingsSection>

      <SettingsSection title="Preferences">
        <SettingRow
          icon="moon-outline"
          title="Dark Mode"
          type="switch"
          value={
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: colors.input, true: colors.primary }}
              thumbColor={colors.light}
            />
          }
          onPress={() => {}}
        />
        <SettingRow
          icon="notifications-outline"
          title="Notifications"
          type="switch"
          value={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.input, true: colors.primary }}
              thumbColor={colors.light}
            />
          }
          onPress={() => {}}
        />
      </SettingsSection>

      <SettingsSection title="About">
        <SettingRow
          icon="information-circle-outline"
          title="App Version"
          value="1.0.0"
          onPress={() => {}}
        />
        <SettingRow
          icon="document-text-outline"
          title="Terms of Service"
          value=""
          onPress={() => {}}
        />
        <SettingRow
          icon="shield-outline"
          title="Privacy Policy"
          value=""
          onPress={() => {}}
        />
      </SettingsSection>

      <Pressable
        style={styles.logoutButton}
        onPress={() => supabase.auth.signOut()}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    padding: 20,
    backgroundColor: colors.light,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.dark,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.greyLight,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 12,
  },
  sectionContent: {
    backgroundColor: colors.light,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.input,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: colors.light,
    borderBottomWidth: 1,
    borderBottomColor: colors.input,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingIcon: {
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    color: colors.dark,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingValue: {
    fontSize: 16,
    color: colors.greyLight,
    marginRight: 8,
  },
  logoutButton: {
    marginTop: 32,
    marginHorizontal: 20,
    backgroundColor: colors.input,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: {
    color: colors.orange,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Page;

import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Linking,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Award,
  GraduationCap,
  Shield,
  ExternalLink,
  Sun,
  Moon,
  Sparkles,
  Users,
} from "lucide-react-native";

import {
  ABOUT_COPY,
  ACADEMIC_BACKGROUND,
  APP_INFO,
  MENTOR_INFO,
  PROJECT_TEAM,
  TEAM_INTRO,
} from "../constants/appInfo";
import { radius, spacing } from "../theme/theme";
import { useTheme } from "../theme/ThemeContext";

const PRIVACY_URL = "https://ev-finder-india.online/privacy";

export const AboutSupportScreen: React.FC = () => {
  const { isDark, colors, toggleTheme } = useTheme();
  const [openingPrivacy, setOpeningPrivacy] = useState(false);
  const [linkError, setLinkError] = useState<string | null>(null);

  const handleOpenPrivacy = async () => {
    setOpeningPrivacy(true);
    setLinkError(null);
    try {
      const supported = await Linking.canOpenURL(PRIVACY_URL);
      if (!supported) {
        setLinkError("No browser is available on this device to open the Privacy Policy.");
        return;
      }
      await Linking.openURL(PRIVACY_URL);
    } catch (err) {
      setLinkError(err instanceof Error ? err.message : "Could not open Privacy Policy link.");
    } finally {
      setOpeningPrivacy(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Hero Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <View style={styles.heroHeaderRow}>
            <View style={styles.logoFrame}>
              <Image
                source={require("../../assets/icon.png")}
                style={styles.logoImage}
                resizeMode="contain"
                accessibilityLabel="EV Stations India Logo"
              />
            </View>

            <View style={styles.heroTitleBlock}>
              <Text style={[styles.appName, { color: colors.foreground }]}>
                {APP_INFO.appName}
              </Text>
              <View style={styles.taglineRow}>
                <Sparkles size={13} color={colors.success} />
                <Text style={[styles.taglineText, { color: colors.success }]}>
                  {APP_INFO.tagline}
                </Text>
              </View>
              <Text style={[styles.versionText, { color: colors.foregroundMuted }]}>
                Version {APP_INFO.version}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.themeToggleBtn,
                { backgroundColor: colors.backgroundCardSolid, borderColor: colors.border },
              ]}
              onPress={toggleTheme}
              accessibilityLabel="Toggle Light or Dark Theme"
            >
              {isDark ? (
                <Sun size={17} color="#f59e0b" fill="#f59e0b" />
              ) : (
                <Moon size={17} color={colors.primary} fill={colors.primary} />
              )}
            </TouchableOpacity>
          </View>

          {ABOUT_COPY.description.map((para, idx) => (
            <Text key={idx} style={[styles.bodyText, { color: colors.foregroundMuted }]}>
              {para}
            </Text>
          ))}
        </View>

        {/* Mission & Vision */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Our Mission</Text>
          <Text style={[styles.bodyText, { color: colors.foregroundMuted }]}>
            {ABOUT_COPY.mission}
          </Text>

          <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

          <Text style={[styles.sectionTitle, { color: colors.success }]}>Our Vision</Text>
          <Text style={[styles.bodyText, { color: colors.foregroundMuted }]}>
            {ABOUT_COPY.vision}
          </Text>
        </View>

        {/* Team Build & Contributors (names only, no avatar logos) */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <View style={styles.iconHeadingRow}>
            <Users size={19} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Team Build &amp; Contributors
            </Text>
          </View>
          <Text style={[styles.bodyText, { color: colors.foregroundMuted }]}>{TEAM_INTRO}</Text>

          <View style={styles.teamList}>
            {PROJECT_TEAM.map((member) => (
              <View
                key={member.id}
                style={[
                  styles.teamCard,
                  { backgroundColor: colors.backgroundInput, borderColor: colors.border },
                ]}
              >
                <Text style={[styles.memberName, { color: colors.foreground }]}>
                  {member.name}
                </Text>
                <Text style={[styles.memberRole, { color: colors.foregroundMuted }]}>
                  {member.designation}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mentorship & Industry Guidance */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.primary },
          ]}
        >
          <View style={styles.iconHeadingRow}>
            <Award size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              {MENTOR_INFO.title}
            </Text>
          </View>
          <Text style={[styles.mentorName, { color: colors.foreground }]}>{MENTOR_INFO.name}</Text>
          <Text style={[styles.mentorRole, { color: colors.primary }]}>
            {MENTOR_INFO.designation}
          </Text>
          <Text style={[styles.mentorOrg, { color: colors.foregroundMuted }]}>
            {MENTOR_INFO.organization}
          </Text>
          <Text style={[styles.bodyText, { color: colors.foregroundMuted }]}>
            {MENTOR_INFO.acknowledgement}
          </Text>
        </View>

        {/* Academic Background */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <View style={styles.iconHeadingRow}>
            <GraduationCap size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              {ACADEMIC_BACKGROUND.title}
            </Text>
          </View>
          <Text style={[styles.mentorName, { color: colors.foreground }]}>
            {ACADEMIC_BACKGROUND.institution}
          </Text>
          <Text style={[styles.bodyText, { color: colors.foregroundMuted }]}>
            {ACADEMIC_BACKGROUND.description}
          </Text>
        </View>

        {/* Privacy Policy Only */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Privacy Policy</Text>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.accent }]}
            onPress={handleOpenPrivacy}
            disabled={openingPrivacy}
            activeOpacity={0.85}
          >
            {openingPrivacy ? (
              <ActivityIndicator size="small" color={colors.accentForeground} />
            ) : (
              <Shield size={16} color={colors.accentForeground} />
            )}
            <Text style={[styles.actionBtnText, { color: colors.accentForeground }]}>
              {openingPrivacy ? "Opening Privacy Policy..." : "View Privacy Policy"}
            </Text>
            <ExternalLink size={14} color={colors.accentForeground} />
          </TouchableOpacity>
          <Text style={[styles.subtleNote, { color: colors.foregroundSubtle }]}>{PRIVACY_URL}</Text>
          {linkError ? (
            <Text style={[styles.errorText, { color: colors.destructive }]}>{linkError}</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl, gap: spacing.lg },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  logoFrame: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: "#ffffff",
    padding: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: { width: "100%", height: "100%" },
  heroTitleBlock: { flex: 1, gap: 2 },
  appName: { fontSize: 20, fontWeight: "900" },
  taglineRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  taglineText: { fontSize: 12, fontWeight: "800" },
  versionText: { fontSize: 11, fontWeight: "600" },
  themeToggleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: { fontSize: 17, fontWeight: "800" },
  iconHeadingRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  bodyText: { fontSize: 13, lineHeight: 20 },
  subtleNote: { fontSize: 11, lineHeight: 16 },
  divider: { height: 1, marginVertical: 2 },
  teamList: { gap: spacing.sm },
  teamCard: {
    borderRadius: radius.md,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    gap: 2,
  },
  memberName: { fontSize: 14, fontWeight: "800", letterSpacing: 0.4 },
  memberRole: { fontSize: 12, fontWeight: "600" },
  mentorName: { fontSize: 16, fontWeight: "900" },
  mentorRole: { fontSize: 13, fontWeight: "700" },
  mentorOrg: { fontSize: 12, fontWeight: "600" },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
  },
  actionBtnText: { fontSize: 13, fontWeight: "800" },
  errorText: { fontSize: 12, fontWeight: "600" },
});

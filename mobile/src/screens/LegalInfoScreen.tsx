import React, { useState, useLayoutEffect, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  ActivityIndicator,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ExternalLink, AlertCircle, Shield, FileText, Database, Code2 } from "lucide-react-native";

import type { LegalDocType, RootStackParamList } from "../navigation/types";
import {
  APP_INFO,
  LEGAL_LINKS,
  MOBILE_DATA_SOURCES,
  MOBILE_OPEN_SOURCE_LICENSES,
} from "../constants/appInfo";
import { radius, spacing } from "../theme/theme";
import { useTheme, type AppThemeColors } from "../theme/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "LegalInfo">;

interface DocSection {
  heading: string;
  body: string[];
}

const DOC_TITLES: Record<LegalDocType, string> = {
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
  disclaimer: "Disclaimer",
  acknowledgements: "Data Sources & Acknowledgements",
  licenses: "Open Source Licences",
};

const DOC_WEB_URLS: Partial<Record<LegalDocType, string>> = {
  privacy: LEGAL_LINKS.privacyPolicy,
  terms: LEGAL_LINKS.termsAndConditions,
  disclaimer: LEGAL_LINKS.disclaimer,
  acknowledgements: LEGAL_LINKS.acknowledgements,
};

function getDocSections(doc: LegalDocType): DocSection[] {
  switch (doc) {
    case "privacy":
      return [
        {
          heading: "Effective Date & Policy Notes",
          body: [
            `Effective Date: ${APP_INFO.policyEffectiveDate} · Last Updated: ${APP_INFO.policyLastUpdated}.`,
            `Privacy & Review Deletion Contact: ${APP_INFO.supportEmail} (${APP_INFO.supportEmailNote}).`,
          ],
        },
        {
          heading: "1. Application Identity & No-Account Design",
          body: [
            `${APP_INFO.appName} (${APP_INFO.androidPackage}, v${APP_INFO.version}) does not require registration or login, shows no third-party advertisements, and contains no analytics or ad-tracking SDKs.`,
          ],
        },
        {
          heading: "2. Foreground Location Permission",
          body: [
            "With your consent, the app uses Android foreground permissions (ACCESS_COARSE_LOCATION and ACCESS_FINE_LOCATION) only while open to center the map and fetch nearby stations via GET /api/v1/stations/nearby. Background location is never requested.",
            "If you deny location permission, you can continue using city search, filters, and connector guides normally.",
          ],
        },
        {
          heading: "3. Local Cache & Optional Public Reviews",
          body: [
            "Up to 60 recently loaded stations are cached on-device in AsyncStorage for offline fallback. Clearing app storage or uninstalling removes this cache.",
            `Optional station reviews submitted by you (optional display name defaulting to 'EV Driver', rating, plug condition, comment) are stored in the backend MySQL database for public display. To request deletion of a review you submitted, email ${APP_INFO.supportEmail} with the station name and review details.`,
          ],
        },
        {
          heading: "4. Third-Party Services, Encryption & Hosting",
          body: [
            "All API communication uses HTTPS encryption in transit. Interactive maps fetch tiles from OpenStreetMap (tile.openstreetmap.org, https://wiki.osmfoundation.org/wiki/Privacy_Policy) and Leaflet assets from unpkg.com. Tapping directions opens Google Maps (https://policies.google.com/privacy) or Apple Maps (https://www.apple.com/legal/privacy/) externally. API requests connect to Render (https://render.com/privacy), and OTA app updates check Expo (https://expo.dev/privacy) over HTTPS without personal user data.",
          ],
        },
      ];
    case "terms":
      return [
        {
          heading: "Draft Notice",
          body: [
            "Legal owner entity and governing jurisdiction are pending confirmation before public release.",
          ],
        },
        {
          heading: "1. Discovery Platform Only",
          body: [
            `${APP_INFO.appName} is an informational charging station discovery app. It does not own, operate, or manage physical charging stations, reservations, or payments.`,
          ],
        },
        {
          heading: "2. Acceptable Use & Road Safety",
          body: [
            "Use the app lawfully, avoid abusive requests or misleading reviews, and never operate the app while driving.",
          ],
        },
        {
          heading: "3. Third-Party Providers & Accuracy",
          body: [
            "Representative port counts, status labels, ratings, and pricing in the base directory are sample informational values. Verify live status and tariffs directly with the charging operator.",
          ],
        },
        {
          heading: "4. Limitations & Mandatory Rights",
          body: [
            "The app is provided on an 'as is' informational basis without excluding any legally mandatory consumer rights.",
          ],
        },
      ];
    case "disclaimer":
      return [
        {
          heading: "1. Informational & Navigation Use",
          body: [
            "Charging station listings, pins, and connector guides are provided for informational and navigation purposes only.",
          ],
        },
        {
          heading: "2. Changing Availability & Tariffs",
          body: [
            "Station availability, operating hours, pricing, and connector compatibility can change without notice. Representative base directory status and pricing are sample values—verify directly with the charging provider.",
          ],
        },
        {
          heading: "3. External Maps & Road Safety",
          body: [
            "Third-party map tiles and directions (OpenStreetMap, Google Maps, Apple Maps) may contain inaccuracies. Follow road safety rules and never operate the app while driving.",
          ],
        },
        {
          heading: "4. Consumer Rights",
          body: [
            "EV Stations India does not guarantee that every listed station is operational. Nothing here excludes legally mandatory consumer rights.",
          ],
        },
      ];
    case "acknowledgements":
      return [
        {
          heading: "Dataset Provenance Notice",
          body: [
            "The 8,025-station directory is served from the EV Stations India REST API and MySQL dataset. Confirm upstream dataset provenance and public redistribution permissions before commercial or Play Store release.",
          ],
        },
        ...MOBILE_DATA_SOURCES.map((s) => ({
          heading: s.title,
          body: [s.detail],
        })),
      ];
    case "licenses":
      return MOBILE_OPEN_SOURCE_LICENSES.map((lib) => ({
        heading: `${lib.name} (${lib.license})`,
        body: [lib.purpose],
      }));
  }
}

export const LegalInfoScreen: React.FC<Props> = ({ route, navigation }) => {
  const { doc } = route.params;
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [openingWeb, setOpeningWeb] = useState(false);
  const [webError, setWebError] = useState<string | null>(null);

  const title = DOC_TITLES[doc];
  const webUrl = DOC_WEB_URLS[doc];
  const sections = getDocSections(doc);

  useLayoutEffect(() => {
    navigation.setOptions({ title });
  }, [navigation, title]);

  const handleOpenWeb = async () => {
    if (!webUrl) return;
    setOpeningWeb(true);
    setWebError(null);
    try {
      const supported = await Linking.canOpenURL(webUrl);
      if (!supported) {
        setWebError("No browser is available on this device to open the web link.");
        return;
      }
      await Linking.openURL(webUrl);
    } catch (err) {
      setWebError(err instanceof Error ? err.message : "Could not open external link.");
    } finally {
      setOpeningWeb(false);
    }
  };

  const renderHeaderIcon = () => {
    if (doc === "privacy") return <Shield size={20} color={colors.accent} />;
    if (doc === "acknowledgements") return <Database size={20} color={colors.accent} />;
    if (doc === "licenses") return <Code2 size={20} color={colors.accent} />;
    return <FileText size={20} color={colors.accent} />;
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <View style={styles.iconBox}>{renderHeaderIcon()}</View>
          <View style={styles.headerTextWrap}>
            <Text style={styles.headerTitle}>{title}</Text>
            <Text style={styles.headerSub}>
              {APP_INFO.appName} · Version {APP_INFO.version}
            </Text>
          </View>
        </View>

        {webUrl ? (
          <TouchableOpacity
            style={styles.webButton}
            onPress={handleOpenWeb}
            disabled={openingWeb}
            activeOpacity={0.85}
          >
            {openingWeb ? (
              <ActivityIndicator size="small" color={colors.accentForeground} />
            ) : (
              <ExternalLink size={15} color={colors.accentForeground} />
            )}
            <Text style={styles.webButtonText}>
              {openingWeb ? "Opening Browser..." : "View Public Page Online"}
            </Text>
          </TouchableOpacity>
        ) : null}

        {webError ? (
          <View style={styles.errorBanner}>
            <AlertCircle size={15} color={colors.destructive} />
            <Text style={styles.errorText}>{webError}</Text>
          </View>
        ) : null}
      </View>

      {sections.map((section) => (
        <View key={section.heading} style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>{section.heading}</Text>
          {section.body.map((p, idx) => (
            <Text key={idx} style={styles.sectionBody}>
              {p}
            </Text>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

const createStyles = (colors: AppThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: spacing.lg,
      paddingBottom: spacing.xxxl,
      gap: spacing.md,
    },
    headerCard: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
      gap: spacing.md,
    },
    headerTop: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    iconBox: {
      width: 42,
      height: 42,
      borderRadius: radius.md,
      backgroundColor: colors.backgroundInput,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    headerTextWrap: {
      flex: 1,
    },
    headerTitle: {
      color: colors.foreground,
      fontSize: 18,
      fontWeight: "800",
    },
    headerSub: {
      color: colors.foregroundMuted,
      fontSize: 12,
      marginTop: 2,
    },
    webButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingVertical: 11,
      paddingHorizontal: spacing.md,
    },
    webButtonText: {
      color: colors.accentForeground,
      fontSize: 13,
      fontWeight: "800",
    },
    errorBanner: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.destructiveBg,
      borderRadius: radius.sm,
      padding: spacing.sm,
    },
    errorText: {
      color: colors.destructive,
      fontSize: 12,
      flex: 1,
    },
    sectionCard: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: spacing.lg,
      gap: spacing.xs,
    },
    sectionHeading: {
      color: colors.foreground,
      fontSize: 15,
      fontWeight: "800",
      marginBottom: 4,
    },
    sectionBody: {
      color: colors.foregroundMuted,
      fontSize: 13,
      lineHeight: 20,
    },
  });

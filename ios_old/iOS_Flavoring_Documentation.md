# iOS Flavoring Implementation Documentation

## Overview

The Zumlo iOS project implements a **target-based flavoring strategy** using two separate Xcode targets to differentiate between Production and Staging environments. This approach allows the app to be built with different configurations, bundle identifiers, and Firebase projects for each environment.

## Flavor Architecture

### Two-Target Approach

The project uses **two distinct native targets** in Xcode:

1. **Zumlo** (Production/Prod)
2. **ZumloStag** (Staging/Stag)

Each target produces a separate `.app` file with its own configuration, allowing both versions to be installed simultaneously on the same device.

---

## Key Flavoring Components

### 1. Bundle Identifiers

Different bundle identifiers ensure that both flavors can coexist on the same device:

| Flavor | Bundle Identifier | Display Name |
|--------|------------------|--------------|
| **Production** (Zumlo) | `com.zumlo.mentalapp` | Zumlo |
| **Staging** (ZumloStag) | `com.zumlo.app` | ZumloStag |

**Configuration Location:** `ios/Zumlo.xcodeproj/project.pbxproj`
- Production: Lines 892, 1026
- Staging: Lines 1160, 1294

---

### 2. Info.plist Files

Each flavor has its own Info.plist file with flavor-specific configurations:

#### Production Info.plist
- **Path:** `ios/Zumlo/Info.plist`
- **Bundle Display Name:** Zumlo
- **URL Schemes:** 
  - `com.googleusercontent.apps.232705133608-ekg106bi78r2ql097evqso13s6sklql4`
  - `zumlo`
  - `zumloApp`
  - `fb1134815774527603`
- **Google Client ID:** `1029527483193-5j0s9695u0gevdaighu7igrglumjs9ni.apps.googleusercontent.com`

#### Staging Info.plist
- **Path:** `ios/ZumloStag-Info.plist`
- **Bundle Display Name:** ZumloStag
- **URL Schemes:** 
  - `com.googleusercontent.apps.1029527483193-5j0s9695u0gevdaighu7igrglumjs9ni`
  - `zumlo`
  - `zumloApp`
  - `fb1134815774527603`
- **Google Client ID:** `1029527483193-5j0s9695u0gevdaighu7igrglumjs9ni.apps.googleusercontent.com`

---

### 3. Firebase Configuration

Each flavor connects to a different Firebase project using separate `GoogleService-Info.plist` files:

#### Production Firebase Config
- **Path:** `ios/Prod/GoogleService-Info.plist`
- **Bundle ID:** `com.zumlo.mentalapp`
- **Project ID:** `zumlo-9835c`
- **Google App ID:** `1:232705133608:ios:43c631f2bb49fccfba391d`
- **API Key:** `AIzaSyBwdhgIe5IWi6u_Mc6cYeg_Qs8MBLdEI4c`
- **Client ID:** `232705133608-ekg106bi78r2ql097evqso13s6sklql4.apps.googleusercontent.com`

#### Staging Firebase Config
- **Path:** `ios/Stag/GoogleService-Info.plist`
- **Bundle ID:** `com.zumlo.app`
- **Project ID:** `zumlo-6dc05`
- **Google App ID:** `1:1029527483193:ios:98515af8e30bf7a1466ee8`
- **API Key:** `AIzaSyBCwzguCllWMeeavN_9x6pVAr7dKgysm2g`
- **Client ID:** `1029527483193-5j0s9695u0gevdaighu7igrglumjs9ni.apps.googleusercontent.com`

**Build Phase Integration:**
- Production target includes `Prod/GoogleService-Info.plist` (line 424 in project.pbxproj)
- Staging target includes `Stag/GoogleService-Info.plist` (line 451 in project.pbxproj)

---

### 4. Code Signing & Provisioning

Each flavor uses different development teams for code signing:

| Flavor | Development Team | Configuration |
|--------|-----------------|---------------|
| **Production** | `376ZYNM5A7` | Debug |
| **Production** | `376ZYNM5A7` | Release |
| **Staging** | `376ZYNM5A7` | Debug |
| **Staging** | `9YXYXHMYU8` | Release |

**Entitlements:**
- Production Debug: `Zumlo/Zumlo.entitlements`
- Production Release: `Zumlo/ZumloRelease.entitlements`
- Staging: Uses the same entitlements as Production

---

### 5. CocoaPods Integration

The Podfile defines a nested target structure:

```ruby
target 'Zumlo' do
  config = use_native_modules!
  use_react_native!(
    :path => config[:reactNativePath],
    :flipper_configuration => flipper_config,
    :app_path => "#{Pod::Config.instance.installation_root}/.."
  )

  target 'ZumloTests' do
    inherit! :complete
  end

  target 'ZumloStag' do
    inherit! :complete
  end
end
```

**Key Points:**
- `ZumloStag` inherits all dependencies from the parent `Zumlo` target
- Separate Pod configurations are generated for each target:
  - `Pods-Zumlo.debug.xcconfig`
  - `Pods-Zumlo.release.xcconfig`
  - `Pods-Zumlo-ZumloStag.debug.xcconfig`
  - `Pods-Zumlo-ZumloStag.release.xcconfig`

---

### 6. Build Schemes

Two separate build schemes are configured:

1. **Zumlo.xcscheme** - Production scheme
   - Path: `ios/Zumlo.xcodeproj/xcshareddata/xcschemes/Zumlo.xcscheme`
   - Builds the `Zumlo` target

2. **ZumloStag.xcscheme** - Staging scheme
   - Path: `ios/Zumlo.xcodeproj/xcshareddata/xcschemes/ZumloStag.xcscheme`
   - Builds the `ZumloStag` target

---

### 7. Shared Resources

Both targets share the same source code and resources:

- **Source Files:**
  - `AppDelegate.h` / `AppDelegate.mm`
  - `main.m`
  
- **Assets:**
  - `Images.xcassets` (shared app icons)
  - `LaunchScreen.storyboard`
  - Poppins font files

- **Entitlements:**
  - `Zumlo.entitlements` (Debug)
  - `ZumloRelease.entitlements` (Release)

---

## Build Configuration Summary

### Production (Zumlo)

```yaml
Target Name: Zumlo
Product Name: Zumlo
Bundle Identifier: com.zumlo.mentalapp
Info.plist: Zumlo/Info.plist
Firebase Config: Prod/GoogleService-Info.plist
Development Team (Debug): 376ZYNM5A7
Development Team (Release): 376ZYNM5A7
Marketing Version: 1.1
Build Number: 2
```

### Staging (ZumloStag)

```yaml
Target Name: ZumloStag
Product Name: ZumloStag
Bundle Identifier: com.zumlo.app
Info.plist: ZumloStag-Info.plist
Firebase Config: Stag/GoogleService-Info.plist
Development Team (Debug): 376ZYNM5A7
Development Team (Release): 9YXYXHMYU8
Marketing Version: 1.1
Build Number: 2
```

---

## How It Works

### 1. **Target Selection**
When building the app, you select which scheme/target to build:
- Select **Zumlo** scheme → builds Production app
- Select **ZumloStag** scheme → builds Staging app

### 2. **Resource Inclusion**
During the build process:
- The selected target's Info.plist is used
- The corresponding Firebase `GoogleService-Info.plist` is included in the app bundle
- All shared resources (code, assets) are compiled into the target

### 3. **Bundle Creation**
Each target produces a separate `.app` bundle:
- `Zumlo.app` with bundle ID `com.zumlo.mentalapp`
- `ZumloStag.app` with bundle ID `com.zumlo.app`

### 4. **Installation**
Both apps can be installed on the same device simultaneously because they have different bundle identifiers.

---

## Advantages of This Approach

✅ **Clean Separation:** Each environment has its own target with isolated configurations  
✅ **Simultaneous Installation:** Different bundle IDs allow both flavors on one device  
✅ **Firebase Isolation:** Each flavor connects to its own Firebase project  
✅ **Type Safety:** Compile-time configuration (no runtime switching)  
✅ **Xcode Native:** Uses standard Xcode features without custom scripts  
✅ **CocoaPods Compatible:** Works seamlessly with dependency management  

---

## Disadvantages

❌ **Code Duplication Risk:** Need to ensure both targets stay in sync  
❌ **Maintenance Overhead:** Changes to build settings must be applied to both targets  
❌ **Podfile Complexity:** Nested target structure can be confusing  
❌ **Build Time:** Building both targets separately takes more time  

---

## Comparison with Android Flavoring

| Aspect | iOS (Target-Based) | Android (Product Flavors) |
|--------|-------------------|---------------------------|
| **Mechanism** | Separate Xcode targets | Gradle product flavors |
| **Configuration** | Multiple Info.plist files | Single build.gradle with flavor configs |
| **Dependencies** | Inherited via CocoaPods | Flavor-specific dependencies in Gradle |
| **Bundle ID** | Set per target | Set per flavor in build.gradle |
| **Build Output** | Separate .app files | Separate .apk/.aab files |
| **Complexity** | Higher (more Xcode config) | Lower (centralized in Gradle) |

---

## Best Practices

1. **Keep Targets in Sync:** When adding new files or settings, ensure both targets are updated
2. **Use Shared Code:** Maximize code sharing between targets to avoid duplication
3. **Automate Builds:** Use CI/CD to build both flavors automatically
4. **Version Control:** Commit both `.xcscheme` files to ensure team consistency
5. **Firebase Setup:** Use separate Firebase projects for each environment
6. **Testing:** Test both flavors independently before release

---

## Building Each Flavor

### Via Xcode
1. Open `Zumlo.xcworkspace`
2. Select the desired scheme from the scheme selector:
   - **Zumlo** for Production
   - **ZumloStag** for Staging
3. Build and run (⌘R)

### Via Command Line

**Production:**
```bash
cd ios
xcodebuild -workspace Zumlo.xcworkspace \
  -scheme Zumlo \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  clean archive
```

**Staging:**
```bash
cd ios
xcodebuild -workspace Zumlo.xcworkspace \
  -scheme ZumloStag \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  clean archive
```

---

## File Structure

```
ios/
├── Prod/
│   └── GoogleService-Info.plist          # Production Firebase config
├── Stag/
│   └── GoogleService-Info.plist          # Staging Firebase config
├── Zumlo/
│   ├── AppDelegate.h
│   ├── AppDelegate.mm
│   ├── Images.xcassets/
│   ├── Info.plist                        # Production Info.plist
│   ├── LaunchScreen.storyboard
│   ├── Zumlo.entitlements
│   ├── ZumloRelease.entitlements
│   └── main.m
├── Zumlo.xcodeproj/
│   ├── project.pbxproj                   # Contains both target definitions
│   └── xcshareddata/
│       └── xcschemes/
│           ├── Zumlo.xcscheme            # Production scheme
│           └── ZumloStag.xcscheme        # Staging scheme
├── Zumlo.xcworkspace/
├── ZumloStag-Info.plist                  # Staging Info.plist
├── Podfile                               # Defines nested target structure
└── Podfile.lock
```

---

## Summary

The Zumlo iOS project uses a **target-based flavoring approach** with two separate Xcode targets (`Zumlo` and `ZumloStag`) to manage Production and Staging environments. Each target has:

- Its own **bundle identifier** (`com.zumlo.mentalapp` vs `com.zumlo.app`)
- Its own **Info.plist** file
- Its own **Firebase configuration** (separate projects)
- Its own **build scheme**
- Shared **source code and assets**

This approach provides clean environment separation and allows both flavors to be installed simultaneously on the same device, making it ideal for development and testing workflows.

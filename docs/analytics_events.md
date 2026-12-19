# Analytics Events Documentation

This document describes the custom analytics events implemented in the Bible Planner landing page.

## Event Reference

| Event Name | Description | Trigger | Parameters |
|:--- |:--- |:--- |:--- |
| **`page_view`** | Triggered when a user views a page. | On route change or initial load. | `page_path` (string): Current URL path.<br>`page_title` (string): Document title. |
| **`select_content`** | Triggered when a user clicks a content CTA (Legal). | Click on specific links/buttons. | `content_type` (string): 'legal'.<br>`item_id` (string): 'privacy_policy', 'terms_of_service'.<br>`origin` (string): 'footer'. |
| **`download_click`** | Triggered when a user clicks a download button. | Click on App Store or Google Play buttons. | `platform` (string): 'ios' or 'android'.<br>`origin` (string): 'header_main_button', 'header_menu', 'hero', 'platforms', 'cta_section', 'footer'. |
| **`web_app_click`** | Triggered when a user opens the web app. | Click on any link to web.bibleplanner.app. | `origin` (string): 'header_menu', 'hero', 'episodes', 'platforms', 'cta_section', 'footer'. |
| **`demo_interaction`** | Triggered when a user plays with one of the landing's demos. | Click inside a demo. | `demo` (string): 'phone', 'episodes', 'highlights', 'study', 'listen', 'text_size'.<br>`action` (string): What was done, e.g. 'mark_day', 'tab_books', 'episode_2', 'yellow', 'play'. |
| **`faq_open`** | Triggered when a user opens a question. | Click on a question. | `question` (number): Its position, from 1. |
| **`download_confirmation_view`** | Triggered when the platform mismatch confirmation modal is shown. | User clicks download button for wrong platform. | `current_platform` (string): Detected OS (e.g., 'iOS/macOS').<br>`clicked_store` (string): Name of store clicked.<br>`recommended_store` (string): Name of recommend store. |
| **`download_confirmation_confirm`** | Triggered when user proceeds to the *recommended* store from the modal. | Click 'Go to [Recommended]'. | `recommended_store` (string): Name of store opened. |
| **`download_confirmation_continue`** | Triggered when user proceeds to the *clicked* (wrong) store from the modal. | Click 'Continue to [Clicked]'. | `clicked_store` (string): Name of store opened. |
| **`download_confirmation_dismiss`** | Triggered when user closes the modal without action. | Click 'X' or outside. | `method` (string): 'close_button' etc. |
| **`menu_click`** | Triggered when a user opens a menu. | Menu toggle button click. | `menu_id` (string): 'download_menu', 'language_menu', 'theme_menu'. |
| **`menu_dismiss`** | Triggered when a user closes a menu. | Toggle button, outside click, Escape, or a choice. | `menu_id` (string): 'download_menu', 'language_menu', 'theme_menu'.<br>`method` (string): 'toggle_button', 'click_outside', 'escape', 'navigation'. |
| **`logo_click`** | Triggered when user clicks the logo or app title. | Click on logo/title. | `target` (string): 'text'. |
| **`navigation_click`** | Triggered when user clicks a navigation link. | Click on header or footer navigation links. | `target` (string): Target section/URL.<br>`origin` (string, optional): Origin of the click. |
| **`social_click`** | Triggered when user clicks a social media or repository link. | Click on Instagram or GitHub icons/links. | `platform` (string): 'instagram' or 'github'.<br>`origin` (string): 'footer', 'open_source_mobile', 'open_source_web'. |
| **`language_change`** | Triggered when user switches language. | Language button click. | `language` (string): Language code (e.g., 'en', 'pt', 'es'). |
| **`theme_change`** | Triggered when user switches theme. | A choice in the theme menu. | `theme` (string): 'light', 'dark' or 'system'. |
| **`traffic_source`** | Triggered when a user visits with UTM parameters. | App load or route change with `utm_source` present. | `source` (string): UTM source.<br>`medium` (string, optional): UTM medium.<br>`campaign` (string, optional): UTM campaign.<br>`term` (string, optional): UTM term.<br>`content` (string, optional): UTM content. |

## Implementation Details

- **Page Views**: Implemented via a `useEffect` hook in `App.tsx` that listens for location changes using `react-router-dom`'s `useLocation`.
- **Traffic Source**: Implemented directly in `App.tsx`. Parses URL query parameters for standard UTM tags (`utm_source`, `utm_medium`, etc.) and logs a `traffic_source` event if found. Query parameters are preserved during language redirects.
- **Menu Tracking**: `Menu` in `Header.tsx` logs how each menu was closed.
- **Download Confirmation**: Logic is centralized in `useDownloadConfirmation` hook, which intercepts `onClick` events for download buttons.

## OpenAI Ads (ChatGPT ads) funnel

The OpenAI Ads pixel (`oaiq`, base snippet in `index.html`, helpers in `src/openaiAds.ts`) measures the ad funnel. Each step is a conversion event in Ads Manager → Conversions, on the "My first pixel" data source.

| Step | Event | Sent by | Ads Manager conversion |
|:--- |:--- |:--- |:--- |
| Landing page visit | `page_viewed` (standard) | Pixel, once per route path | — (create one if needed) |
| Store click | `custom` → `download_click` | Pixel, whenever `download_click` is logged, and on `/download/*` redirects | "Clique em baixar" |
| Android install | `app_installed` (standard) | `track-app-install` edge function (bible-planner-api), reported by the app on first launch | "App instalado" |

- **Attribution**: the pixel captures `oppref` from the ad's landing URL (cookie `__oppref`). Google Play links carry `referrer=<utm_* + oppref>`, so the Android app reads `oppref` for `app_installed`, and Firebase Analytics attributes `first_open` to the utm_* values.
- **UTMs**: the landing utm_* values are kept in `sessionStorage` for the whole visit. When `oppref` is present without a `utm_source`, the referrer defaults to `utm_source=openai&utm_medium=cpc`.
- iOS installs cannot be attributed: the App Store has no install referrer.

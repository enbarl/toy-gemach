// Lightweight i18n: a typed dictionary for he/en UI strings.
// Toy NAMES/descriptions are shown as entered by the manager; only the
// interface + the fixed lists (categories/age/condition) are translated.

export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "he";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "he" || value === "en";
}

export function dirForLocale(locale: Locale): "rtl" | "ltr" {
  return locale === "he" ? "rtl" : "ltr";
}

export const dictionaries = {
  he: {
    // brand / chrome
    appName: 'גמ"ח צעצועים',
    appTagline: "צעצועים לכל ילד, באהבה",
    nav_catalog: "קטלוג",
    nav_admin: "ניהול",
    lang_toggle: "EN",
    lang_toggle_aria: "החלפת שפה",

    // home (placeholder until the catalog is built)
    home_welcome: 'ברוכים הבאים לגמ"ח הצעצועים! 🧸',
    home_intro: 'כאן תוכלו לעיין בכל הצעצועים הזמינים בגמ"ח — לפי שם, קטגוריה וגיל.',
    home_browse: "לצפייה בקטלוג",
    home_soon: "המון צעצועים מחכים לכם בקטלוג — לחצו על הכפתור! 🎉",
    contact_title: "יצירת קשר",
    hours_title: "שעות פתיחה",
    hours_value: "א-ה 18:00-21:00",

    // admin / login
    login_title: "כניסת מנהל",
    login_subtitle: "התחברו כדי לנהל את הקטלוג והמלאי",
    login_email: "אימייל",
    login_password: "סיסמה",
    login_submit: "התחברות",
    login_loading: "מתחבר…",
    login_error_invalid: "אימייל או סיסמה שגויים",
    login_error_missing: "נא למלא אימייל וסיסמה",
    admin_title: "אזור ניהול",
    admin_nav_toys: "צעצועים",
    admin_nav_lists: "קטגוריות וגיל",
    admin_logout: "התנתקות",
    admin_back_to_site: "לאתר",
    admin_signed_in_as: "מחובר/ת כ-",

    // catalog
    catalog_title: "קטלוג הצעצועים",
    catalog_subtitle: 'כל הצעצועים הזמינים בגמ"ח',
    search_placeholder: "חיפוש לפי שם או קוד…",
    filter_all_categories: "כל הקטגוריות",
    filter_all_ages: "כל הגילאים",
    toys_word: "צעצועים",
    card_code: "קוד",
    card_room: "חדר",
    card_shelf: "מדף",
    card_age: "גיל",
    stock_available: "במלאי",
    stock_out: "אזל",
    no_results: "לא נמצאו צעצועים מתאימים",
    no_results_hint: "נסו לשנות את החיפוש או הסינון",
    catalog_empty: "עדיין אין צעצועים בקטלוג",

    // admin — toys management
    admin_add_toy: "הוספת צעצוע",
    admin_edit_toy: "עריכת צעצוע",
    admin_search_placeholder: "חיפוש לפי שם או קוד…",
    admin_no_toys: "אין עדיין צעצועים. הוסיפו את הראשון! 🧸",
    admin_count_label: 'סה"כ',
    field_name: "שם הצעצוע",
    field_code: "קוד",
    field_category: "קטגוריה",
    field_age: "טווח גיל",
    field_room: "חדר",
    field_shelf: "מדף",
    field_stock: "כמות במלאי",
    field_condition: "מצב תקינות",
    field_description: "תיאור / הערות",
    field_optional: "(לא חובה)",
    code_suggested_hint: "קוד מוצע — ניתן לשנות",
    select_placeholder: "בחרו…",
    form_save: "שמירה",
    form_saving: "שומר…",
    form_cancel: "ביטול",
    action_edit: "עריכה",
    action_delete: "מחיקה",
    action_give_one: "נמסר אחד",
    action_update_stock: "עדכן",
    confirm_delete: "למחוק את הצעצוע לצמיתות?",
    err_duplicate_code: "הקוד כבר קיים — בחרו קוד אחר",
    err_missing: "נא למלא את כל שדות החובה",
    err_failed: "אירעה שגיאה. נסו שוב.",
    err_boundary_title: "אופס, משהו השתבש",
    err_boundary_retry: "נסו שוב",

    // admin — lists (categories & age ranges)
    lists_title: "ניהול קטגוריות וטווחי גיל",
    lists_categories: "קטגוריות",
    lists_age_ranges: "טווחי גיל",
    col_he: "עברית",
    col_en: "אנגלית",
    list_add: "הוספה",
    list_in_use: "בשימוש",
    list_delete_blocked: "לא ניתן למחוק — בשימוש בצעצועים",
    confirm_delete_item: "למחוק לצמיתות?",
    lists_empty: "עדיין אין פריטים",

    // condition values (codes -> labels)
    condition_ok: "תקין",
    condition_missing_parts: "חסרים חלקים",
    condition_broken: "לא תקין",

    // footer
    loading: "טוען…",
    not_found_title: "אופס! הדף לא נמצא",
    not_found_back: "חזרה לדף הבית",
    footer_made: "נבנה באהבה לקהילה ❤️",
  },
  en: {
    appName: "Toy Gemach",
    appTagline: "Toys for every child, with love",
    nav_catalog: "Catalog",
    nav_admin: "Admin",
    lang_toggle: "עב",
    lang_toggle_aria: "Switch language",

    home_welcome: "Welcome to the Toy Gemach! 🧸",
    home_intro: "Browse all the toys available in the gemach — by name, category and age.",
    home_browse: "Browse the catalog",
    home_soon: "Lots of toys are waiting in the catalog — click the button! 🎉",
    contact_title: "Contact",
    hours_title: "Opening hours",
    hours_value: "Sun–Thu 18:00–21:00",

    // admin / login
    login_title: "Manager login",
    login_subtitle: "Sign in to manage the catalog and stock",
    login_email: "Email",
    login_password: "Password",
    login_submit: "Sign in",
    login_loading: "Signing in…",
    login_error_invalid: "Incorrect email or password",
    login_error_missing: "Please enter email and password",
    admin_title: "Admin area",
    admin_nav_toys: "Toys",
    admin_nav_lists: "Categories & age",
    admin_logout: "Log out",
    admin_back_to_site: "View site",
    admin_signed_in_as: "Signed in as",

    // catalog
    catalog_title: "Toy catalog",
    catalog_subtitle: "All toys available in the gemach",
    search_placeholder: "Search by name or code…",
    filter_all_categories: "All categories",
    filter_all_ages: "All ages",
    toys_word: "toys",
    card_code: "Code",
    card_room: "Room",
    card_shelf: "Shelf",
    card_age: "Age",
    stock_available: "In stock",
    stock_out: "Out of stock",
    no_results: "No matching toys found",
    no_results_hint: "Try changing your search or filters",
    catalog_empty: "No toys in the catalog yet",

    // admin — toys management
    admin_add_toy: "Add toy",
    admin_edit_toy: "Edit toy",
    admin_search_placeholder: "Search by name or code…",
    admin_no_toys: "No toys yet. Add the first one! 🧸",
    admin_count_label: "Total",
    field_name: "Toy name",
    field_code: "Code",
    field_category: "Category",
    field_age: "Age range",
    field_room: "Room",
    field_shelf: "Shelf",
    field_stock: "Stock quantity",
    field_condition: "Condition",
    field_description: "Description / notes",
    field_optional: "(optional)",
    code_suggested_hint: "Suggested code — you can change it",
    select_placeholder: "Select…",
    form_save: "Save",
    form_saving: "Saving…",
    form_cancel: "Cancel",
    action_edit: "Edit",
    action_delete: "Delete",
    action_give_one: "Give one",
    action_update_stock: "Update",
    confirm_delete: "Permanently delete this toy?",
    err_duplicate_code: "Code already exists — choose another",
    err_missing: "Please fill all required fields",
    err_failed: "Something went wrong. Try again.",
    err_boundary_title: "Oops, something went wrong",
    err_boundary_retry: "Try again",

    // admin — lists (categories & age ranges)
    lists_title: "Manage categories & age ranges",
    lists_categories: "Categories",
    lists_age_ranges: "Age ranges",
    col_he: "Hebrew",
    col_en: "English",
    list_add: "Add",
    list_in_use: "in use",
    list_delete_blocked: "Can't delete — used by toys",
    confirm_delete_item: "Delete permanently?",
    lists_empty: "No items yet",

    condition_ok: "Good",
    condition_missing_parts: "Missing parts",
    condition_broken: "Not working",

    loading: "Loading…",
    not_found_title: "Oops! Page not found",
    not_found_back: "Back to home",
    footer_made: "Built with love for the community ❤️",
  },
} as const;

export type Dictionary = (typeof dictionaries)["he"];
export type TKey = keyof Dictionary;

// Condition codes stored in the DB, mapped to translation keys.
export const conditionKeys = {
  ok: "condition_ok",
  missing_parts: "condition_missing_parts",
  broken: "condition_broken",
} as const satisfies Record<string, TKey>;

export type ConditionCode = keyof typeof conditionKeys;

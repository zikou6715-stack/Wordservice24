import { AppLanguage } from '../types';

export interface Translations {
  // Brand
  brandName: string;

  // Navigation
  navHome: string;
  navServices: string;
  navProviders: string;
  navGovernorates: string;
  navAccount: string;
  navAdmin: string;
  navBack: string;
  navSettings: string;

  // Home
  homeTitle: string;
  homeSubtitle: string;
  homeSearchBtn: string;
  homeCreateAccountBtn: string;
  homeBrowseGroupsTitle: string;
  homeBrowseGroupsSubtitle: string;
  homeExploreDirectoryBtn: string;
  homeGlobalCardTitle: string;
  homeGlobalCardDesc: string;
  homeProviderCardTitle: string;
  homeProviderCardDesc: string;

  // Account
  accountChecking: string;
  accountCreateGoogle: string;
  accountContinueGoogle: string;
  accountOpeningGoogle: string;
  accountGoogleSubtitle: string;
  accountSignedInAs: string;
  fieldName: string;
  fieldNamePlaceholder: string;
  fieldCountry: string;
  fieldCountryPlaceholder: string;
  fieldSelectCountryFirst: string;
  fieldGovernorate: string;
  fieldGovernoratePlaceholder: string;
  fieldDelegation: string;
  fieldDelegationPlaceholder: string;
  fieldSelectGovFirst: string;
  fieldService: string;
  fieldServicePlaceholder: string;
  fieldPhone: string;
  fieldPhonePlaceholder: string;
  fieldPhoneInvalid: string;
  btnSave: string;
  btnSaving: string;
  btnCancelService: string;
  btnCancelingService: string;
  serviceCanceledMsg: string;
  formClearedMsg: string;
  btnSignOut: string;
  btnDeleteAccount: string;
  confirmDeleteTitle: string;
  confirmDeleteYes: string;
  confirmDeleteDeleting: string;
  confirmDeleteNo: string;

  // Picker
  pickerSearchPlaceholder: string;
  pickerNoResults: string;
  pickerLoading: string;
  pickerClose: string;
  pickerUseCustom: string;
  pickerClear: string;

  // Search
  searchLabel: string;
  searchPlaceholder: string;
  searchServicesLabel: string;
  searchAllServices: string;
  searchAllCountries: string;
  searchAllGovs: string;
  searchAllDelegations: string;
  searchBtn: string;
  searchSearching: string;
  searchNoResults: string;
  searchResetFilters: string;
  searchResultsLabel: string;
  searchWhatsapp: string;
  searchCall: string;
  homeCoverage: string;
  dirTitle: string;
  dirSubtitle: string;
  dirSearchCountry: string;
  dirSearchState: string;
  dirViewServices: string;
  dirCitiesLabel: string;
  dirStatesLabel: string;
  dirNoStates: string;

  // Settings
  settingsTitle: string;
  settingsSubtitle: string;
  settingsLanguage: string;
  settingsLanguageDesc: string;
  settingsFontSize: string;
  settingsFontSizeDesc: string;
  fontSmall: string;
  fontNormal: string;
  fontLarge: string;
  settingsQuickLinks: string;
  settingsClearFilters: string;
  settingsFiltersCleared: string;
  settingsAboutTitle: string;
  settingsAboutDesc: string;
  settingsVersion: string;

  // Detail & Profile views
  backToProviders: string;
  backToSearch: string;
  backToServices: string;
  providerUnavailable: string;
  aboutActivity: string;
  locationAddress: string;
  workingHoursLabel: string;
  publishedServices: string;
  viewDetails: string;
  noServicesYet: string;
  serviceUnavailable: string;
  serviceRemovedHint: string;
  estimatedPrice: string;
  serviceDescription: string;
  keywordsLabel: string;
  providerProfileBtn: string;
  verifiedProvider: string;
  pendingReview: string;

  // Feedback toasts & aria labels
  msgWelcome: string;
  msgSignedOut: string;
  msgFillAllFields: string;
  msgSelectStateAndService: string;
  msgProfileSaved: string;
  msgAccountCreated: string;
  msgAccountDeleted: string;
  msgAccountDeleteSignOut: string;
  ariaHome: string;
  ariaMainNav: string;
}

const AR: Translations = {
  brandName: 'خدمات العالم',
  navHome: 'الرئيسية',
  navServices: 'الخدمات',
  navProviders: 'مقدمو الخدمات',
  navGovernorates: 'الدول والولايات',
  navAccount: 'حسابي',
  navAdmin: 'الإدارة',
  navBack: 'رجوع',
  navSettings: 'الإعدادات',

  homeTitle: 'كل الخدمات في مكان واحد',
  homeSubtitle: 'ابحث عن مقدمي الخدمات في جميع دول العالم بسهولة وسرعة.',
  homeSearchBtn: 'البحث عن خدمات',
  homeCreateAccountBtn: 'إنشاء حساب مقدم خدمات',
  homeBrowseGroupsTitle: 'استكشف الأقسام الرئيسية',
  homeBrowseGroupsSubtitle: 'اختر مجال الخدمة للوصول مباشرة إلى المتخصصين في منطقتك.',
  homeExploreDirectoryBtn: 'تصفّح الدول والولايات',
  homeGlobalCardTitle: 'ابحث في أي دولة ومدينة',
  homeGlobalCardDesc: 'تصفّح 250 دولة وأكثر من 5,000 ولاية ومنطقة و149 ألف مدينة ومعتمدية مع اتصال مباشر وواتساب.',
  homeProviderCardTitle: 'اعرض خدماتك أمام الجميع',
  homeProviderCardDesc: 'أنشئ ملفك في دقيقة واحدة بحساب Google وعدّل بياناتك أو ألغِ خدمتك أو احذف حسابك متى شئت.',

  accountChecking: 'جارٍ التحقق من حالة الحساب...',
  accountCreateGoogle: 'إنشاء حساب بواسطة Google',
  accountContinueGoogle: 'المتابعة بحساب Google',
  accountOpeningGoogle: 'جارٍ فتح نافذة Google...',
  accountGoogleSubtitle: 'سجّل الدخول بحساب Google لإدارة بياناتك وخدماتك بأمان من أي جهاز.',
  accountSignedInAs: 'الحساب المتصل',
  fieldName: 'الاسم',
  fieldNamePlaceholder: 'أدخل الاسم الكامل',
  fieldCountry: 'الدولة',
  fieldCountryPlaceholder: 'اختر الدولة',
  fieldSelectCountryFirst: 'اختر الدولة أولاً',
  fieldGovernorate: 'الولاية / المنطقة',
  fieldGovernoratePlaceholder: 'اختر الولاية أو المنطقة',
  fieldDelegation: 'المعتمدية / المدينة',
  fieldDelegationPlaceholder: 'اختر المعتمدية أو المدينة',
  fieldSelectGovFirst: 'اختر الولاية أولاً',
  fieldService: 'الخدمة',
  fieldServicePlaceholder: 'اختر الخدمة',
  fieldPhone: 'رقم الهاتف أو الواتساب',
  fieldPhonePlaceholder: 'مثال: 20123456 أو +21620123456',
  fieldPhoneInvalid: 'يرجى إدخال رقم هاتف أو واتساب صحيح (8 أرقام على الأقل).',
  btnSave: 'حفظ',
  btnSaving: 'جارٍ الحفظ...',
  btnCancelService: 'إلغاء الخدمة',
  btnCancelingService: 'جارٍ الإلغاء...',
  serviceCanceledMsg: 'تم إلغاء الخدمة وإلغاء الحفظ بنجاح.',
  formClearedMsg: 'تم إلغاء البيانات.',
  btnSignOut: 'تسجيل الخروج',
  btnDeleteAccount: 'حذف الحساب',
  confirmDeleteTitle: 'هل تريد بالتأكيد حذف الحساب؟',
  confirmDeleteYes: 'نعم، حذف',
  confirmDeleteDeleting: 'جارٍ الحذف...',
  confirmDeleteNo: 'تراجع',

  pickerSearchPlaceholder: 'اكتب للبحث السريع...',
  pickerNoResults: 'لا توجد نتائج مطابقة.',
  pickerLoading: 'جارٍ التحميل...',
  pickerClose: 'إغلاق',
  pickerUseCustom: 'اعتماد الاسم المكتوب',
  pickerClear: 'مسح الاختيار',

  searchLabel: 'البحث',
  searchPlaceholder: 'ابحث بالاسم أو الخدمة أو المدينة...',
  searchServicesLabel: 'الخدمات',
  searchAllServices: 'جميع الخدمات',
  searchAllCountries: 'جميع الدول',
  searchAllGovs: 'جميع الولايات والمناطق',
  searchAllDelegations: 'جميع المعتمديات والمدن',
  searchBtn: 'بحث',
  searchSearching: 'جارٍ البحث...',
  searchNoResults: 'لا يوجد مقدمو خدمات مطابقون لخيارات البحث.',
  searchResetFilters: 'إعادة ضبط البحث',
  searchResultsLabel: 'النتائج',
  searchWhatsapp: 'واتساب',
  searchCall: 'اتصال',
  homeCoverage: '250 دولة · 5,016 ولاية ومنطقة · 124 خدمة',
  dirTitle: 'دليل الدول والولايات والمعتمديات',
  dirSubtitle: 'تصفّح أي دولة في العالم واختر الولاية أو المدينة للبحث الفوري عن الخدمات.',
  dirSearchCountry: 'ابحث عن دولة...',
  dirSearchState: 'ابحث عن ولاية أو مدينة...',
  dirViewServices: 'عرض الخدمات',
  dirCitiesLabel: 'مدينة / معتمدية',
  dirStatesLabel: 'ولاية / منطقة',
  dirNoStates: 'لا توجد مناطق مطابقة للبحث.',

  settingsTitle: 'الإعدادات',
  settingsSubtitle: 'تحكّم في لغة التطبيق وحجم الخط والروابط الأساسية.',
  settingsLanguage: 'اللغة',
  settingsLanguageDesc: 'اختر لغة عرض التطبيق.',
  settingsFontSize: 'حجم الخط',
  settingsFontSizeDesc: 'اضبط حجم النصوص لتسهيل القراءة.',
  fontSmall: 'صغير',
  fontNormal: 'عادي',
  fontLarge: 'كبير',
  settingsQuickLinks: 'روابط سريعة',
  settingsClearFilters: 'مسح خيارات البحث المحفوظة',
  settingsFiltersCleared: 'تم مسح خيارات البحث بنجاح.',
  settingsAboutTitle: 'حول التطبيق',
  settingsAboutDesc: 'منصة خدمات العالم لربط الباحثين عن الخدمات بمقدمي الخدمات في جميع دول العالم (250 دولة وأكثر من 5,000 ولاية ومنطقة و149 ألف مدينة ومعتمدية).',
  settingsVersion: 'الإصدار',

  backToProviders: 'العودة إلى مقدمي الخدمات',
  backToSearch: 'العودة إلى البحث عن الخدمات',
  backToServices: 'العودة إلى الخدمات',
  providerUnavailable: 'ملف مقدم الخدمة غير متاح',
  aboutActivity: 'نبذة عن النشاط والخدمات',
  locationAddress: 'العنوان والموقع',
  workingHoursLabel: 'أوقات العمل',
  publishedServices: 'الخدمات المنشورة',
  viewDetails: 'عرض التفاصيل',
  noServicesYet: 'لم ينشر مقدم الخدمة أي إعلانات بعد.',
  serviceUnavailable: 'الخدمة غير متوفرة حالياً',
  serviceRemovedHint: 'ربما تمت إزالة هذه الخدمة أو لم تعد نشطة.',
  estimatedPrice: 'التسعيرة التقديرية',
  serviceDescription: 'وصف الخدمة',
  keywordsLabel: 'كلمات مفتاحية',
  providerProfileBtn: 'ملف مقدم الخدمة',
  verifiedProvider: 'مقدم خدمة معتمد',
  pendingReview: 'قيد المراجعة',

  msgWelcome: 'مرحباً بك',
  msgSignedOut: 'تم تسجيل الخروج بنجاح.',
  msgFillAllFields: 'يرجى تعبئة جميع الخانات قبل الحفظ.',
  msgSelectStateAndService: 'يرجى التأكد من اختيار الولاية والخدمة.',
  msgProfileSaved: 'تم حفظ البيانات بنجاح.',
  msgAccountCreated: 'تم حفظ الحساب بنجاح.',
  msgAccountDeleted: 'تم حذف الحساب وإزالة الخدمة من البحث بنجاح.',
  msgAccountDeleteSignOut: 'تمت إزالة الخدمة من البحث وتسجيل الخروج. لحذف حساب Google نهائياً يرجى إعادة تسجيل الدخول والمحاولة مجدداً.',
  ariaHome: 'العودة إلى الصفحة الرئيسية',
  ariaMainNav: 'التنقل الرئيسي',
};

const FR: Translations = {
  brandName: 'Services Monde',
  navHome: 'Accueil',
  navServices: 'Services',
  navProviders: 'Prestataires',
  navGovernorates: 'Pays & Régions',
  navAccount: 'Mon compte',
  navAdmin: 'Admin',
  navBack: 'Retour',
  navSettings: 'Paramètres',

  homeTitle: 'Tous les services en un seul endroit',
  homeSubtitle: 'Trouvez des prestataires dans le monde entier simplement et rapidement.',
  homeSearchBtn: 'Rechercher des services',
  homeCreateAccountBtn: 'Créer un compte prestataire',
  homeBrowseGroupsTitle: 'Explorez les catégories',
  homeBrowseGroupsSubtitle: 'Choisissez un domaine pour trouver des professionnels près de chez vous.',
  homeExploreDirectoryBtn: 'Explorer pays & régions',
  homeGlobalCardTitle: 'Recherchez partout dans le monde',
  homeGlobalCardDesc: 'Parcourez 250 pays, plus de 5 000 régions et 149 000 villes avec appel direct et WhatsApp.',
  homeProviderCardTitle: 'Présentez vos services',
  homeProviderCardDesc: 'Créez votre profil en une minute avec Google et modifiez ou supprimez votre compte à tout moment.',

  accountChecking: 'Vérification du compte...',
  accountCreateGoogle: 'Créer un compte avec Google',
  accountContinueGoogle: 'Continuer avec Google',
  accountOpeningGoogle: 'Ouverture de Google...',
  accountGoogleSubtitle: 'Connectez-vous avec Google pour gérer vos services en toute sécurité depuis n’importe quel appareil.',
  accountSignedInAs: 'Compte connecté',
  fieldName: 'Nom',
  fieldNamePlaceholder: 'Entrez votre nom complet',
  fieldCountry: 'Pays',
  fieldCountryPlaceholder: 'Choisir le pays',
  fieldSelectCountryFirst: 'Choisissez d’abord le pays',
  fieldGovernorate: 'Gouvernorat / Région',
  fieldGovernoratePlaceholder: 'Choisir le gouvernorat ou la région',
  fieldDelegation: 'Délégation / Ville',
  fieldDelegationPlaceholder: 'Choisir la délégation ou la ville',
  fieldSelectGovFirst: 'Choisissez d’abord la région',
  fieldService: 'Service',
  fieldServicePlaceholder: 'Choisir le service',
  fieldPhone: 'Téléphone ou WhatsApp',
  fieldPhonePlaceholder: 'Ex : 20123456 ou +21620123456',
  fieldPhoneInvalid: 'Veuillez saisir un numéro valide (au moins 8 chiffres).',
  btnSave: 'Enregistrer',
  btnSaving: 'Enregistrement...',
  btnCancelService: 'Annuler le service',
  btnCancelingService: 'Annulation...',
  serviceCanceledMsg: 'Le service a été annulé et retiré.',
  formClearedMsg: 'Les données ont été effacées.',
  btnSignOut: 'Déconnexion',
  btnDeleteAccount: 'Supprimer le compte',
  confirmDeleteTitle: 'Voulez-vous vraiment supprimer ce compte ?',
  confirmDeleteYes: 'Oui, supprimer',
  confirmDeleteDeleting: 'Suppression...',
  confirmDeleteNo: 'Annuler',

  pickerSearchPlaceholder: 'Tapez pour rechercher...',
  pickerNoResults: 'Aucun résultat trouvé.',
  pickerLoading: 'Chargement...',
  pickerClose: 'Fermer',
  pickerUseCustom: 'Utiliser ce nom',
  pickerClear: 'Effacer',

  searchLabel: 'Recherche',
  searchPlaceholder: 'Rechercher par nom, service ou ville...',
  searchServicesLabel: 'Services',
  searchAllServices: 'Tous les services',
  searchAllCountries: 'Tous les pays',
  searchAllGovs: 'Toutes les régions',
  searchAllDelegations: 'Toutes les villes',
  searchBtn: 'Rechercher',
  searchSearching: 'Recherche...',
  searchNoResults: 'Aucun prestataire ne correspond à votre recherche.',
  searchResetFilters: 'Réinitialiser',
  searchResultsLabel: 'Résultats',
  searchWhatsapp: 'WhatsApp',
  searchCall: 'Appeler',
  homeCoverage: '250 pays · 5 016 régions · 124 services',
  dirTitle: 'Annuaire des pays et régions',
  dirSubtitle: 'Choisissez n’importe quel pays pour parcourir ses régions et villes.',
  dirSearchCountry: 'Rechercher un pays...',
  dirSearchState: 'Rechercher une région ou ville...',
  dirViewServices: 'Voir les services',
  dirCitiesLabel: 'villes / délégations',
  dirStatesLabel: 'régions',
  dirNoStates: 'Aucune région correspondante.',

  settingsTitle: 'Paramètres',
  settingsSubtitle: 'Gérez la langue, la taille du texte et les raccourcis.',
  settingsLanguage: 'Langue',
  settingsLanguageDesc: 'Choisissez la langue de l’application.',
  settingsFontSize: 'Taille du texte',
  settingsFontSizeDesc: 'Ajustez la taille du texte pour une meilleure lecture.',
  fontSmall: 'Petit',
  fontNormal: 'Normal',
  fontLarge: 'Grand',
  settingsQuickLinks: 'Accès rapide',
  settingsClearFilters: 'Réinitialiser les filtres de recherche',
  settingsFiltersCleared: 'Filtres de recherche réinitialisés.',
  settingsAboutTitle: 'À propos',
  settingsAboutDesc: 'Services Monde connecte les utilisateurs aux prestataires de services dans le monde entier (250 pays, plus de 5 000 régions et 149 000 villes).',
  settingsVersion: 'Version',

  backToProviders: 'Retour aux prestataires',
  backToSearch: 'Retour à la recherche',
  backToServices: 'Retour aux services',
  providerUnavailable: 'Profil indisponible',
  aboutActivity: 'À propos de l’activité',
  locationAddress: 'Adresse et localisation',
  workingHoursLabel: 'Horaires de travail',
  publishedServices: 'Services publiés',
  viewDetails: 'Voir les détails',
  noServicesYet: 'Ce prestataire n’a pas encore publié d’annonces.',
  serviceUnavailable: 'Service indisponible actuellement',
  serviceRemovedHint: 'Ce service a peut-être été supprimé ou désactivé.',
  estimatedPrice: 'Tarif estimé',
  serviceDescription: 'Description du service',
  keywordsLabel: 'Mots-clés',
  providerProfileBtn: 'Profil du prestataire',
  verifiedProvider: 'Prestataire vérifié',
  pendingReview: 'En cours de vérification',

  msgWelcome: 'Bienvenue',
  msgSignedOut: 'Déconnexion réussie.',
  msgFillAllFields: 'Veuillez remplir tous les champs avant d’enregistrer.',
  msgSelectStateAndService: 'Veuillez choisir la région et le service.',
  msgProfileSaved: 'Données enregistrées avec succès.',
  msgAccountCreated: 'Compte créé et enregistré avec succès.',
  msgAccountDeleted: 'Compte supprimé et service retiré de la recherche.',
  msgAccountDeleteSignOut: 'Service retiré et déconnexion effectuée. Reconnectez-vous pour supprimer définitivement le compte Google.',
  ariaHome: 'Retour à l’accueil',
  ariaMainNav: 'Navigation principale',
};

const EN: Translations = {
  brandName: 'World Services',
  navHome: 'Home',
  navServices: 'Services',
  navProviders: 'Providers',
  navGovernorates: 'Countries & Regions',
  navAccount: 'Account',
  navAdmin: 'Admin',
  navBack: 'Back',
  navSettings: 'Settings',

  homeTitle: 'All services in one place',
  homeSubtitle: 'Find trusted service providers worldwide, quickly and simply.',
  homeSearchBtn: 'Search services',
  homeCreateAccountBtn: 'Create provider account',
  homeBrowseGroupsTitle: 'Explore main categories',
  homeBrowseGroupsSubtitle: 'Pick a service group to jump straight to professionals near you.',
  homeExploreDirectoryBtn: 'Browse countries & regions',
  homeGlobalCardTitle: 'Find services in any country',
  homeGlobalCardDesc: 'Browse 250 countries, 5,000+ states & regions, and 149,000+ cities with direct call and WhatsApp.',
  homeProviderCardTitle: 'Showcase your services',
  homeProviderCardDesc: 'Create your profile in a minute with Google and edit, unpublish, or delete your account anytime.',

  accountChecking: 'Checking account status...',
  accountCreateGoogle: 'Create account with Google',
  accountContinueGoogle: 'Continue with Google',
  accountOpeningGoogle: 'Opening Google...',
  accountGoogleSubtitle: 'Sign in with Google to securely manage your services from any device.',
  accountSignedInAs: 'Signed in as',
  fieldName: 'Name',
  fieldNamePlaceholder: 'Enter full name',
  fieldCountry: 'Country',
  fieldCountryPlaceholder: 'Choose country',
  fieldSelectCountryFirst: 'Choose country first',
  fieldGovernorate: 'State / Governorate',
  fieldGovernoratePlaceholder: 'Choose state or governorate',
  fieldDelegation: 'City / Delegation',
  fieldDelegationPlaceholder: 'Choose city or delegation',
  fieldSelectGovFirst: 'Choose state first',
  fieldService: 'Service',
  fieldServicePlaceholder: 'Choose service',
  fieldPhone: 'Phone or WhatsApp',
  fieldPhonePlaceholder: 'e.g. 20123456 or +21620123456',
  fieldPhoneInvalid: 'Please enter a valid phone or WhatsApp number (at least 8 digits).',
  btnSave: 'Save',
  btnSaving: 'Saving...',
  btnCancelService: 'Cancel service',
  btnCancelingService: 'Canceling...',
  serviceCanceledMsg: 'Service canceled and unsaved.',
  formClearedMsg: 'Form cleared.',
  btnSignOut: 'Sign out',
  btnDeleteAccount: 'Delete account',
  confirmDeleteTitle: 'Are you sure you want to delete this account?',
  confirmDeleteYes: 'Yes, delete',
  confirmDeleteDeleting: 'Deleting...',
  confirmDeleteNo: 'Cancel',

  pickerSearchPlaceholder: 'Type to search...',
  pickerNoResults: 'No matching results.',
  pickerLoading: 'Loading...',
  pickerClose: 'Close',
  pickerUseCustom: 'Use typed name',
  pickerClear: 'Clear',

  searchLabel: 'Search',
  searchPlaceholder: 'Search by name, service, or city...',
  searchServicesLabel: 'Services',
  searchAllServices: 'All services',
  searchAllCountries: 'All countries',
  searchAllGovs: 'All states & regions',
  searchAllDelegations: 'All cities & delegations',
  searchBtn: 'Search',
  searchSearching: 'Searching...',
  searchNoResults: 'No service providers match your search.',
  searchResetFilters: 'Reset search',
  searchResultsLabel: 'Results',
  searchWhatsapp: 'WhatsApp',
  searchCall: 'Call',
  homeCoverage: '250 countries · 5,016 states & regions · 124 services',
  dirTitle: 'Countries & regions directory',
  dirSubtitle: 'Browse any country worldwide and jump straight into local services.',
  dirSearchCountry: 'Search countries...',
  dirSearchState: 'Search state or city...',
  dirViewServices: 'View services',
  dirCitiesLabel: 'cities / delegations',
  dirStatesLabel: 'states / regions',
  dirNoStates: 'No matching regions.',

  settingsTitle: 'Settings',
  settingsSubtitle: 'Manage language, text size, and quick actions.',
  settingsLanguage: 'Language',
  settingsLanguageDesc: 'Choose the display language of the app.',
  settingsFontSize: 'Text size',
  settingsFontSizeDesc: 'Adjust text size for easier reading.',
  fontSmall: 'Small',
  fontNormal: 'Normal',
  fontLarge: 'Large',
  settingsQuickLinks: 'Quick links',
  settingsClearFilters: 'Clear saved search filters',
  settingsFiltersCleared: 'Search filters cleared.',
  settingsAboutTitle: 'About',
  settingsAboutDesc: 'World Services connects users with service providers across the globe (250 countries, 5,000+ states & regions, and 149,000+ cities).',
  settingsVersion: 'Version',

  backToProviders: 'Back to providers',
  backToSearch: 'Back to search',
  backToServices: 'Back to services',
  providerUnavailable: 'Provider profile unavailable',
  aboutActivity: 'About the business',
  locationAddress: 'Address & location',
  workingHoursLabel: 'Working hours',
  publishedServices: 'Published services',
  viewDetails: 'View details',
  noServicesYet: 'This provider has not published any listings yet.',
  serviceUnavailable: 'Service currently unavailable',
  serviceRemovedHint: 'This service may have been removed or deactivated.',
  estimatedPrice: 'Estimated price',
  serviceDescription: 'Service description',
  keywordsLabel: 'Keywords',
  providerProfileBtn: 'Provider profile',
  verifiedProvider: 'Verified provider',
  pendingReview: 'Pending review',

  msgWelcome: 'Welcome',
  msgSignedOut: 'Signed out successfully.',
  msgFillAllFields: 'Please fill in all fields before saving.',
  msgSelectStateAndService: 'Please select a state and service.',
  msgProfileSaved: 'Profile saved successfully.',
  msgAccountCreated: 'Account saved successfully.',
  msgAccountDeleted: 'Account deleted and removed from search.',
  msgAccountDeleteSignOut: 'Listing removed and signed out. Sign in again to permanently delete your Google account.',
  ariaHome: 'Back to home',
  ariaMainNav: 'Main navigation',
};

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  ar: AR,
  fr: FR,
  en: EN,
};

export const LANGUAGE_OPTIONS: { id: AppLanguage; label: string; native: string }[] = [
  { id: 'ar', label: 'العربية', native: 'العربية' },
  { id: 'fr', label: 'Français', native: 'Français' },
  { id: 'en', label: 'English', native: 'English' },
];

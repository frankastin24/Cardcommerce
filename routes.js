const router = require('./fuseo/routing');
const Hostcert = require('./controllers/hostcert');

const adminURL = global.__env.ADMIN_URL;

router.get(`/`, Hostcert.welcome)

router.get(`/courses`, Hostcert.courses)
router.get(`/sign-up`, Hostcert.signUp)
router.get(`/busness/[businessSlug]`, Hostcert.logIn)
router.get(`/profile/[profileSlug]`, Hostcert.logIn)
router.get(`/course-builder`, Hostcert.logIn)
router.get(`/assement-builder`, Hostcert.logIn)
router.get('/assement/[assementSlug]', Hostcert.assement)
router.get(`/course/[courseSlug]`, Hostcert.course)
router.get(`/course/[courseSlug]/lesson/[lessonSlug]`, Hostcert.lesson)
router.get(`/reset-password`, Hostcert.resetPassword)
router.get(`/verify-account`, Hostcert.verifyAccount)
router.get(`/contact-us`, Hostcert.contactUs)
router.get(`/about-us`, Hostcert.aboutUs)
router.get(`/faqs`, Hostcert.faqs)
router.get(`/terms-and-conditions`, Hostcert.termsAndConditions)
router.get(`/privacy-policy`, Hostcert.privacyPolicy)
router.get(`/dashboard`, Hostcert.logIn)
 
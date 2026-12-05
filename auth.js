
window.addEventListener("load", function () {

  const message = document.getElementById("message");

  if (!window.google) {
    message.textContent =
      "تعذر تحميل خدمة تسجيل الدخول";
    return;
  }

  google.accounts.id.initialize({
    client_id: CONFIG.GOOGLE_CLIENT_ID,
    callback: handleGoogleLogin,
    ux_mode: "popup",
    auto_select: false
  });

  google.accounts.id.renderButton(
    document.getElementById("googleButton"),
    {
      theme: "outline",
      size: "large",
      text: "signin_with",
      shape: "rectangular",
      locale: "ar"
    }
  );
});

function handleGoogleLogin(response) {

  const message = document.getElementById("message");

  if (!response.credential) {
    message.textContent = "تعذر استلام رمز الهوية";
    return;
  }

  message.textContent =
    "تم استلام رمز الهوية من Google. " +
    "بانتظار ربط خدمة التحقق في الخادم.";

  // لا يتم منح صلاحيات أو فتح بيانات
  // قبل التحقق من الرمز في الخادم.
}

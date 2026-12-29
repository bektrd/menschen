package com.dieperspektive.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.Uri;
import android.net.http.SslError;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.SslErrorHandler;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.window.OnBackInvokedDispatcher;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Saytni (https://bektrd.github.io/menschen/) to'liq ekranda ochadi. Yangi mazmun saytdan keladi, shuning uchun ilovani
 * faqat shu fayl yoki ikonka o'zgarganda qayta yig'ish kerak. Sayt ilovani window.DPApp orqali taniydi (pastdagi Bridge).
 */
public class MainActivity extends Activity {
    static final String HOME = "https://bektrd.github.io/menschen/";
    static final int PAGE = 0xFF0D131B, BAR = 0xFF18212D, FILE = 7, MIC = 8;
    /** Sayt ishlashi uchun eng eski WebView (inset, ?.) va ranglari to'liq chiqadigani (color-mix). */
    static final int WV_MIN = 87, WV_GOOD = 111;
    private static final Pattern GO = Pattern.compile("[A-Za-z0-9_/.\\-]{1,80}");

    private String home = HOME;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private FrameLayout frame, root;
    private View topBar, botBar, splash, panel, full;
    private WebView web;
    private WebChromeClient.CustomViewCallback fullCb;
    private ValueCallback<Uri[]> fileCb;
    private PermissionRequest micReq;
    private TextToSpeech tts;
    private boolean ttsOk, failed;
    private int cTop = BAR, cBot = BAR;
    private boolean lightBars;
    private ConnectivityManager.NetworkCallback netCb;

    // ---------- oyna ----------
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        if (debug() && getIntent().hasExtra("base")) home = getIntent().getStringExtra("base");   // faqat sinov yig'masida
        frame = new FrameLayout(this);
        frame.setBackgroundColor(PAGE);
        root = new FrameLayout(this);
        topBar = new View(this);
        botBar = new View(this);
        frame.addView(root, new FrameLayout.LayoutParams(-1, -1));
        frame.addView(topBar, new FrameLayout.LayoutParams(-1, 0, Gravity.TOP));
        frame.addView(botBar, new FrameLayout.LayoutParams(-1, 0, Gravity.BOTTOM));
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 30) Edge.on(this);
        bars();
        makeSplash();
        if (Build.VERSION.SDK_INT >= 33) Back.on(this);
        int wv = 0;
        try { wv = webViewVersion(); makeWeb(); } catch (RuntimeException e) { web = null; }   // WebView o'chirilgan yoki hozir yangilanyapti
        if (web == null || wv < WV_MIN) { tooOld(); return; }
        String u = state == null ? null : state.getString("url");
        web.loadUrl(u != null && mine(Uri.parse(u)) ? u : home + go(getIntent()));
        watchNet();
        if (wv < WV_GOOD) suggestUpdate();
    }

    /** API 30+: ilova butun ekranni egallaydi, tizim panellari o'rnini sayt rangidagi ikki yo'lak to'ldiradi. */
    private static final class Edge {
        static void on(MainActivity a) {
            Window w = a.getWindow();
            w.setDecorFitsSystemWindows(false);
            w.setStatusBarColor(Color.TRANSPARENT);
            w.setNavigationBarColor(Color.TRANSPARENT);
            w.setNavigationBarContrastEnforced(false);
            a.frame.setOnApplyWindowInsetsListener((v, in) -> {
                Insets s = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), k = in.getInsets(WindowInsets.Type.ime());
                FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) a.root.getLayoutParams();
                p.setMargins(s.left, s.top, s.right, Math.max(s.bottom, k.bottom));
                a.root.setLayoutParams(p);
                height(a.topBar, s.top);
                height(a.botBar, s.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        static void height(View v, int h) {
            ViewGroup.LayoutParams p = v.getLayoutParams();
            p.height = h;
            v.setLayoutParams(p);
        }
        static void light(Window w, boolean on) {
            WindowInsetsController c = w.getInsetsController();
            int m = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            if (c != null) c.setSystemBarsAppearance(on ? m : 0, m);
        }
        static void hide(Window w, boolean on) {
            WindowInsetsController c = w.getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            if (on) c.hide(WindowInsets.Type.systemBars()); else c.show(WindowInsets.Type.systemBars());
        }
    }

    private static final class Back {
        static void on(MainActivity a) {
            a.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, a::back);
        }
    }

    /** Tizim panellari rangi: tepasi — sayt menyusi, pasti — tablar yoki sahifa rangi. */
    private void bars() {
        topBar.setBackgroundColor(cTop);
        botBar.setBackgroundColor(cBot);
        frame.setBackgroundColor(cBot);   // yotiq holatda kamera o'yig'i yonidagi yo'lak ham sayt rangida
        if (Build.VERSION.SDK_INT >= 30) { Edge.light(getWindow(), lightBars); return; }
        getWindow().setStatusBarColor(cTop);
        int f = lightBars ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR : 0;
        if (Build.VERSION.SDK_INT >= 26) {
            getWindow().setNavigationBarColor(cBot);
            if (lightBars) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        }
        frame.setSystemUiVisibility(f);
    }

    // ---------- sayt ----------
    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void makeWeb() {
        if (debug()) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        web.setBackgroundColor(PAGE);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(Math.max(100, Math.min(120, Math.round(getResources().getConfiguration().fontScale * 100))));
        s.setUserAgentString(s.getUserAgentString() + " dPApp/" + version());
        web.addJavascriptInterface(new Bridge(), "DPApp");
        web.setDownloadListener((url, ua, cd, mime, len) -> open(url));
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (mine(r.getUrl())) return false;
                if (r.isForMainFrame()) open(r.getUrl().toString());
                return true;
            }
            @Override public void onPageFinished(WebView v, String url) {
                if (failed) return;
                hidePanel();
                ui.postDelayed(MainActivity.this::hideSplash, 1500);   // sayt DPApp.ready() ni chaqirmasa ham ochiladi
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) { failed = true; showOffline(0); }
            }
            @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) {
                if (r.isForMainFrame() && e.getStatusCode() >= 500) { failed = true; showOffline(2); }
            }
            @Override public void onReceivedSslError(WebView v, SslErrorHandler h, SslError e) {
                h.cancel();
                if (mine(Uri.parse(e.getUrl()))) { failed = true; showOffline(1); }
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {   // xotira yetmay qolsa ilova yopilib ketmaydi
                String url = web.getUrl();
                hideFull();
                root.removeView(web);
                web.destroy();
                makeWeb();
                web.loadUrl(url != null && mine(Uri.parse(url)) ? url : home);
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) { ui.post(() -> askMic(r)); }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (micReq == r) micReq = null; }
            @Override public boolean onJsConfirm(WebView v, String url, String msg, JsResult r) { return dialog(msg, r, true); }
            @Override public boolean onJsAlert(WebView v, String url, String msg, JsResult r) { return dialog(msg, r, false); }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try { startActivityForResult(p.createIntent(), FILE); return true; } catch (ActivityNotFoundException e) { fileCb = null; return false; }
            }
            @Override public void onShowCustomView(View v, CustomViewCallback cb) { showFull(v, cb); }
            @Override public void onHideCustomView() { hideFull(); }
        });
        root.addView(web, 0, new FrameLayout.LayoutParams(-1, -1));
    }

    private boolean debug() { return (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0; }

    /** Faqat o'z saytimiz ilova ichida ochiladi (APK fayl — tashqarida). */
    private boolean mine(Uri u) { return (u + "/").startsWith(home) && !(u.getPath() + "").endsWith(".apk"); }

    // ---------- mikrofon (telc mock: Sprechen) ----------
    /** Faqat o'z saytimizga va faqat mikrofon: birinchi marta telefonning o'zi ruxsat so'raydi. */
    private void askMic(PermissionRequest r) {
        boolean mic = false;
        for (String x : r.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x)) mic = true;
        Uri o = r.getOrigin(), h = Uri.parse(home);
        if (!mic || o == null || !(h.getScheme() + "://" + h.getHost()).equals(o.getScheme() + "://" + o.getHost())) { r.deny(); return; }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { giveMic(r, true); return; }
        if (micReq != null) giveMic(micReq, false);
        micReq = r;
        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC);
    }
    private static void giveMic(PermissionRequest r, boolean ok) {
        try { if (ok) r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else r.deny(); } catch (IllegalStateException ignored) { }   // sahifa allaqachon yopilgan
    }
    @Override public void onRequestPermissionsResult(int code, String[] p, int[] g) {
        super.onRequestPermissionsResult(code, p, g);
        PermissionRequest r = micReq;
        if (code != MIC || r == null) return;
        micReq = null;
        giveMic(r, g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED);
    }

    /** Boshqa saytlar, Telegram va yuklamalar tashqi ilovada ochiladi. */
    private void open(String url) {
        Uri u = Uri.parse(url);
        String s = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.ROOT);
        if (!s.equals("https") && !s.equals("http") && !s.equals("mailto") && !s.equals("tg") && !s.equals("tel")) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (ActivityNotFoundException ignored) { }
    }

    private static String go(Intent i) {
        Uri u = i == null ? null : i.getData();
        String g = u != null && u.isHierarchical() ? u.getQueryParameter("go") : null;
        return g != null && GO.matcher(g).matches() ? "#/" + g : "";
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        String g = go(i);
        if (web != null && !g.isEmpty()) web.evaluateJavascript("location.hash='" + g + "'", null);
    }

    private boolean dialog(String msg, JsResult r, boolean ask) {
        if (isFinishing()) { r.cancel(); return true; }
        AlertDialog.Builder b = new AlertDialog.Builder(this).setMessage(msg).setPositiveButton(android.R.string.ok, (d, w) -> r.confirm()).setOnCancelListener(d -> r.cancel());
        if (ask) b.setNegativeButton(android.R.string.cancel, (d, w) -> r.cancel());
        b.show();
        return true;
    }

    // ---------- orqaga ----------
    void back() {
        if (full != null) { hideFull(); return; }
        if (panel != null || web == null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("window.dpBack?(dpBack()?1:0):(location.hash.length>2?(history.back(),1):0)", v -> { if (!"1".equals(v)) moveTaskToBack(true); });
    }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { back(); }

    // ---------- video to'liq ekranda ----------
    private void showFull(View v, WebChromeClient.CustomViewCallback cb) {
        if (full != null) { cb.onCustomViewHidden(); return; }
        full = v;
        fullCb = cb;
        v.setBackgroundColor(Color.BLACK);
        frame.addView(v, new FrameLayout.LayoutParams(-1, -1));
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        if (Build.VERSION.SDK_INT >= 30) Edge.hide(getWindow(), true);
        else frame.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
    private void hideFull() {
        if (full == null) return;
        frame.removeView(full);
        full = null;
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        if (Build.VERSION.SDK_INT >= 30) Edge.hide(getWindow(), false);
        bars();
        if (fullCb != null) fullCb.onCustomViewHidden();
        fullCb = null;
    }

    // ---------- ochilish ekrani va internet yo'q holati ----------
    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    private void makeSplash() {
        FrameLayout f = new FrameLayout(this);
        f.setBackgroundColor(PAGE);
        ImageView i = new ImageView(this);
        i.setImageResource(R.drawable.splash);
        f.addView(i, new FrameLayout.LayoutParams(dp(288), dp(288), Gravity.CENTER));
        frame.addView(splash = f, new FrameLayout.LayoutParams(-1, -1));
        ui.postDelayed(this::hideSplash, 9000);
    }
    private void hideSplash() {
        if (splash == null) return;
        View s = splash;
        splash = null;
        s.animate().alpha(0).setDuration(220).withEndAction(() -> frame.removeView(s)).start();
    }

    private String tr(String uz, String ru, String en) {
        String l = Locale.getDefault().getLanguage();
        return l.equals("ru") ? ru : l.equals("en") ? en : uz;
    }
    /** Sayt ochilmadi. why: 0 — internet yo'q, 1 — xavfsizlik sertifikati o'tmadi (ko'pincha telefon sanasi noto'g'ri), 2 — server vaqtincha javob bermadi. */
    private void showOffline(int why) {
        String again = tr("Qayta urinish", "Повторить", "Try again");
        if (why == 2) ui.postDelayed(() -> { if (panel != null) retry(); }, 15000);
        if (why == 1) panel(tr("Ulanib bo'lmadi", "Не удалось подключиться", "Could not connect"), tr("Telefoningizdagi sana va vaqt to'g'riligini tekshiring.", "Проверьте, правильно ли на телефоне выставлены дата и время.", "Check that the date and time on your phone are correct."), again, this::retry, null, null);
        else if (why == 2) panel(tr("Bir daqiqada ochiladi", "Откроется через минуту", "Back in a minute"), tr("Sayt yangilanayotgan bo'lishi mumkin. Ilova o'zi qayta urinadi.", "Возможно, сайт обновляется. Приложение попробует снова само.", "The site may be updating. The app will try again by itself."), again, this::retry, null, null);
        else panel(tr("Internet yo'q", "Нет интернета", "No internet"), tr("Internetni yoqing, ilova o'zi ochiladi.", "Включите интернет, приложение откроется само.", "Turn on the internet and the app will open by itself."), again, this::retry, null, null);
    }
    private void panel(String title, String body, String yes, Runnable onYes, String no, Runnable onNo) {
        hideSplash();
        if (panel != null) return;
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        l.setGravity(Gravity.CENTER);
        l.setBackgroundColor(PAGE);
        l.setPadding(dp(32), dp(32), dp(32), dp(32));
        l.setClickable(true);
        ImageView i = new ImageView(this);
        i.setImageResource(R.drawable.splash);
        l.addView(i, new LinearLayout.LayoutParams(dp(200), dp(200)));
        l.addView(text(title, 24, Color.WHITE, true));
        l.addView(text(body, 16, 0xFF9CAEC2, false));
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-2, dp(52));
        p.topMargin = dp(20);
        l.addView(button(yes, 0xFFCF392B, onYes), p);
        if (no != null) {
            p = new LinearLayout.LayoutParams(-2, dp(52));
            p.topMargin = dp(8);
            l.addView(button(no, Color.TRANSPARENT, onNo), p);
        }
        root.addView(panel = l, new FrameLayout.LayoutParams(-1, -1));
    }
    private Button button(String s, int color, Runnable act) {
        Button b = new Button(this);
        b.setText(s);
        b.setAllCaps(false);
        b.setTextColor(Color.WHITE);
        b.setTextSize(17);
        b.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        b.setPadding(dp(28), 0, dp(28), 0);
        b.setStateListAnimator(null);
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        g.setCornerRadius(dp(14));
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x33FFFFFF), g, null));
        b.setOnClickListener(v -> act.run());
        return b;
    }
    private TextView text(String s, int sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        t.setGravity(Gravity.CENTER);
        t.setPadding(0, 0, 0, dp(8));
        if (bold) t.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        return t;
    }
    private void hidePanel() { if (panel != null) { root.removeView(panel); panel = null; } }
    private void retry() {
        failed = false;
        String u = web.getUrl();
        web.loadUrl(u != null && mine(Uri.parse(u)) ? u : home);
    }
    private void watchNet() {
        ConnectivityManager m = getSystemService(ConnectivityManager.class);
        if (m == null) return;
        netCb = new ConnectivityManager.NetworkCallback() {
            @Override public void onAvailable(Network n) { ui.postDelayed(() -> { if (panel != null) retry(); }, 700); }
        };
        try { m.registerDefaultNetworkCallback(netCb); } catch (RuntimeException e) { netCb = null; }
    }

    // ---------- eski WebView (sayt shu orqali chiziladi, u Play Market'dan alohida yangilanadi) ----------
    private int webViewVersion() {
        Matcher m = Pattern.compile("Chrome/(\\d+)").matcher(WebSettings.getDefaultUserAgent(this));
        return m.find() ? Integer.parseInt(m.group(1)) : 999;
    }
    private void updateWebView() {
        PackageInfo p = Build.VERSION.SDK_INT >= 26 ? WebView.getCurrentWebViewPackage() : null;
        open("https://play.google.com/store/apps/details?id=" + (p != null ? p.packageName : "com.google.android.webview"));
    }
    /** Sayt umuman ishlamaydi. */
    private void tooOld() {
        panel(tr("Telefonni yangilash kerak", "Нужно обновление", "Update needed"), tr("«Android System WebView» juda eski. Uni Play Market'dan yangilang va ilovani qayta oching.", "«Android System WebView» сильно устарел. Обновите его в Play Маркете и откройте приложение снова.", "“Android System WebView” is too old. Update it in the Play Store and open the app again."),
            tr("Yangilash", "Обновить", "Update"), this::updateWebView, tr("Brauzerda ochish", "Открыть в браузере", "Open in browser"), () -> open(HOME));
    }
    /** Ishlaydi, lekin ba'zi ranglar chiqmaydi: 3 kunda bir marta taklif. */
    private void suggestUpdate() {
        SharedPreferences p = getPreferences(MODE_PRIVATE);
        if (System.currentTimeMillis() - p.getLong("wv", 0) < 3 * 86400000L) return;
        p.edit().putLong("wv", System.currentTimeMillis()).apply();
        new AlertDialog.Builder(this).setMessage(tr("Telefoningizdagi «Android System WebView» eskirgan. Hamma narsa to'g'ri ko'rinishi uchun uni yangilang.", "«Android System WebView» на вашем телефоне устарел. Обновите его, чтобы всё выглядело правильно.", "“Android System WebView” on your phone is out of date. Update it so everything looks right."))
            .setPositiveButton(tr("Yangilash", "Обновить", "Update"), (d, w) -> updateWebView()).setNegativeButton(tr("Keyinroq", "Позже", "Later"), null).show();
    }

    // ---------- saytdan chaqiriladigan funksiyalar: window.DPApp ----------
    private int version() {
        try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 1; }
    }
    private final class Bridge {
        @JavascriptInterface public int version() { return MainActivity.this.version(); }
        /** Sahifa tayyor: ochilish ekrani yo'qoladi. */
        @JavascriptInterface public void ready() { ui.post(MainActivity.this::hideSplash); }
        /** Tizim panellari rangi: "#rrggbb", "#rrggbb", belgilar qoraytirilsinmi. */
        @JavascriptInterface public void bars(String top, String bottom, boolean light) {
            ui.post(() -> {
                try { cTop = Color.parseColor(top); cBot = Color.parseColor(bottom); } catch (RuntimeException e) { return; }
                lightBars = light;
                if (full == null) MainActivity.this.bars();
            });
        }
        /** Telefon ovozi (audio fayli yo'q gaplar uchun): WebView'da speechSynthesis yo'q. */
        @JavascriptInterface public void speak(String text, String lang, double rate) { ui.post(() -> say(text, lang, (float) rate)); }
        @JavascriptInterface public void hush() { ui.post(() -> { if (tts != null) tts.stop(); }); }
        @JavascriptInterface public void copy(String text) {
            ui.post(() -> { ClipboardManager c = getSystemService(ClipboardManager.class); if (c != null) c.setPrimaryClip(ClipData.newPlainText("diePerspektive", text)); });
        }
        @JavascriptInterface public void share(String text) {
            ui.post(() -> { try { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null)); } catch (ActivityNotFoundException ignored) { } });
        }
    }
    private void say(String text, String lang, float rate) {
        if (text == null || lang == null) return;
        if (tts == null) { tts = new TextToSpeech(this, st -> { ttsOk = st == TextToSpeech.SUCCESS; if (ttsOk) say(text, lang, rate); }); return; }
        if (!ttsOk || tts.setLanguage(Locale.forLanguageTag(lang)) < TextToSpeech.LANG_AVAILABLE) return;
        tts.setSpeechRate(Math.max(.4f, Math.min(1.5f, rate)));
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "dp");
    }

    // ---------- hayot sikli ----------
    @Override protected void onActivityResult(int req, int res, Intent d) {
        super.onActivityResult(req, res, d);
        if (req != FILE || fileCb == null) return;
        fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, d));
        fileCb = null;
    }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); if (web != null) b.putString("url", web.getUrl()); }
    @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); if (tts != null) tts.stop(); }
    @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); }
    @Override protected void onDestroy() {
        ui.removeCallbacksAndMessages(null);
        if (netCb != null) try { getSystemService(ConnectivityManager.class).unregisterNetworkCallback(netCb); } catch (RuntimeException ignored) { }
        if (tts != null) tts.shutdown();
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }
}
